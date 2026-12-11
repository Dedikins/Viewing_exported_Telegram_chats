"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { Worker } = require("node:worker_threads");

const fixtureRoot = path.join(__dirname, "fixtures", "telegram-export");
const parserPath = path.join(__dirname, "..", "parser-worker.js");

async function collectFiles(directory, relativeDirectory = "") {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    const relativePath = relativeDirectory ? `${relativeDirectory}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      result.push(...await collectFiles(absolutePath, relativePath));
    } else if (entry.isFile()) {
      const stat = await fs.stat(absolutePath);
      result.push({
        path: relativePath.replace(/\\/g, "/"),
        size: stat.size,
        type: relativePath.endsWith(".txt") ? "text/plain" : "text/html"
      });
    }
  }
  return result;
}

async function runParser(fileMetadata) {
  const htmlPaths = fileMetadata
    .map((file) => file.path)
    .filter((filePath) => /^messages(?:\d+)?\.html?$/i.test(path.posix.basename(filePath)));
  return new Promise((resolve, reject) => {
    let settled = false;
    const worker = new Worker(parserPath, {
      workerData: {
        mode: "node",
        rootDir: fixtureRoot,
        htmlPaths,
        fileMetadata,
        archiveName: "Тестовый экспорт"
      }
    });
    worker.on("message", (message) => {
      if (message.type === "result") {
        settled = true;
        worker.terminate().catch(() => {});
        resolve(message.payload);
      }
      if (message.type === "error") {
        settled = true;
        worker.terminate().catch(() => {});
        reject(new Error(message.message));
      }
    });
    worker.once("error", (error) => {
      if (!settled) {
        settled = true;
        reject(error);
      }
    });
    worker.once("exit", (code) => {
      if (!settled) {
        settled = true;
        reject(new Error(`Parser worker exited without a result (${code}).`));
      }
    });
  });
}

async function main() {
  const files = await collectFiles(fixtureRoot);
  files.push({ path: "photos/thumb_1.jpg", size: 128, type: "image/jpeg" });
  files.push({ path: "video_messages/thumb_1.jpg", size: 256, type: "image/jpeg" });
  files.push({ path: "videos/thumb_2.jpg", size: 256, type: "image/jpeg" });
  files.push({ path: "stickers/sticker_1.webp", size: 512, type: "image/webp" });
  const parsed = await runParser(files);
  assert.equal(parsed.chats.length, 1, "две части одного чата должны объединиться");
  assert.equal(parsed.chats[0].name, "Проверочный чат");
  assert.equal(parsed.chats[0].messages.length, 15);

  const [first, second, service, forwarded, roundVideo, voiceMessage, reacted, regularVideo, sticker, tgsSticker, realPhoto, multiMedia, multiRound, album, bulkMedia] = parsed.chats[0].messages;
  assert.match(first.text, /Привет, & добро пожаловать! — жирный текст/);
  assert.equal(first.links[0].url, "https://example.invalid/archive");
  assert.equal(first.media[0].kind, "photo");
  assert.equal(first.media[0].exists, false, "отсутствующее фото должно остаться аккуратным вложением");
  assert.equal(first.media[0].thumb, "photos/thumb_1.jpg", "обложка фото должна подхватываться из img");
  assert.equal(first.media.length, 1, "thumbnail не должна появляться отдельным медиа-элементом");
  assert.match(second.reply, /Ответ на сообщение Анны/);
  assert.equal(second.replyToId, "message1");
  assert.equal(second.media[0].exists, true, "локальный документ должен сопоставиться с относительным путём");
  assert.equal(service.service, true);
  assert.match(service.text, /добавил заметку/);
  assert.ok(Number.isFinite(service.date), "у сервисного сообщения должна сохраняться дата");
  assert.equal(forwarded.sender, "");
  assert.match(forwarded.forwarded, /Дмитрий/);
  assert.match(forwarded.text, /Добавил комментарий/);
  assert.equal(roundVideo.media[0].kind, "video");
  assert.equal(roundVideo.media[0].round, true);
  assert.equal(roundVideo.media[0].duration, "0:06");
  assert.equal(roundVideo.media[0].thumb, "video_messages/thumb_1.jpg");
  assert.equal(voiceMessage.media[0].kind, "audio");
  assert.equal(voiceMessage.media[0].voice, true);
  assert.equal(voiceMessage.media[0].duration, "0:07");
  assert.equal(reacted.reactions.length, 2);
  assert.equal(reacted.reactions[0].emoji, "👍");
  assert.equal(reacted.reactions[0].count, "2");
  assert.equal(reacted.reactions[0].active, true);
  assert.equal(reacted.reactions[1].emoji, "🔥");
  assert.equal(regularVideo.media[0].kind, "video");
  assert.equal(regularVideo.media[0].round, false);
  assert.equal(regularVideo.media[0].label, "Видео");
  assert.equal(regularVideo.media[0].thumb, "videos/thumb_2.jpg");
  assert.equal(sticker.media[0].kind, "sticker");
  assert.equal(sticker.media[0].path, "stickers/sticker_1.webp");
  assert.equal(sticker.media[0].thumb, "");
  assert.equal(tgsSticker.media[0].kind, "sticker");
  assert.equal(tgsSticker.media[0].path, "stickers/sticker_2.tgs");
  assert.equal(realPhoto.media[0].kind, "photo");
  assert.equal(realPhoto.media[0].exists, true);
  assert.equal(realPhoto.media[0].thumb, "");
  assert.equal(multiMedia.media.length, 2);
  assert.match(multiMedia.text, /Несколько медиа/);
  assert.ok(multiMedia.media.every((item) => item.kind === "photo" && item.exists));
  assert.equal(multiRound.media.length, 3);
  assert.ok(multiRound.media.some((item) => item.round && item.thumb === "video_messages/thumb_1.jpg"));
  assert.equal(album.media.length, 2);
  assert.equal(album.album, true);
  assert.deepEqual(album.albumIds, ["message14", "message15"]);
  assert.match(album.sender, /Борис/);
  assert.match(album.text, /Подпись альбома/);
  assert.ok(album.reactions.some((reaction) => reaction.emoji === "🔥" && reaction.count === "3"));
  assert.equal(bulkMedia.media.length, 10);
  assert.ok(bulkMedia.media.every((item) => item.kind === "photo" && item.exists));

  console.log("OK: части чата, reply, пересылка, кружок, голосовое, реакции, видео и стикер разобраны.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
