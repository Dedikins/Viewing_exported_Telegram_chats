"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { _electron: electron } = require("playwright-core");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const FIXTURE = path.join(__dirname, "fixtures", "telegram-export");

async function makeUserData(prefix) {
  return fs.mkdtemp(path.join(os.tmpdir(), prefix));
}

async function launchReader(userData, { openFolder = true, extraArgs = [] } = {}) {
  const app = await electron.launch({
    args: [
      ".",
      `--user-data-dir=${userData}`,
      ...(openFolder ? [`--open-folder=${FIXTURE}`] : []),
      ...extraArgs
    ],
    cwd: PROJECT_ROOT,
    env: {
      ...process.env,
      ELECTRON_DISABLE_SECURITY_WARNINGS: "1"
    }
  });
  const page = await app.firstWindow();
  await page.waitForSelector(".chat-row", { timeout: 45000 });
  await page.waitForSelector(".message-row", { timeout: 45000 });
  return { app, page };
}

test("UI: открытие фикстуры, поиск, профиль, медиа и экспорт", async () => {
  const userData = await makeUserData("archive-reader-ui-");
  const exportPath = path.join(userData, "Проверочный чат — переписка.txt");
  const { app, page } = await launchReader(userData);
  try {
    assert.match(await page.title(), /Архив переписок/);
    assert.equal(await page.locator(".chat-row").count(), 1);
    assert.match(await page.locator("#headerChatName").textContent(), /Проверочный чат/);
    assert.ok(await page.locator(".message-row").count() >= 8, "ожидались сообщения из обеих частей экспорта");
    assert.equal(await page.locator(".service-row").count(), 1);
    assert.match(await page.locator(".message-text").first().textContent(), /Привет/);
    assert.equal(await page.evaluate(() => document.documentElement.dataset.archiveSource), "parse");
    assert.equal(await page.evaluate(() => document.documentElement.dataset.archiveScan), "full");
    assert.ok(await page.locator(".media-missing").count() >= 1, "отсутствующие вложения должны показываться заглушками");
    await page.waitForSelector(".message-sticker.is-tgs .tgs-sticker.is-ready", { timeout: 20000 });
    assert.equal(await page.locator(".message-media-grid.count-2").count(), 2, "несколько медиа и альбомы должны собираться в сетку");
    assert.equal(await page.locator(".message-media-grid.count-2 .message-media-open").count(), 4);
    assert.equal(await page.locator(".message-media-grid.count-3").count(), 1, "три медиа должны собираться в мозаику");
    assert.equal(await page.locator(".message-media-grid.count-3 > *").count(), 3);
    assert.equal(await page.locator(".message-media-grid.count-3 .message-round-thumb").count(), 1);
    assert.equal(await page.locator(".message-media-grid.count-many").count(), 1, "10+ медиа должны получать раскрываемую сетку");
    const visibleBefore = await page.evaluate(() => [...document.querySelectorAll(".message-media-grid.count-many > *")]
      .filter((node) => getComputedStyle(node).display !== "none").length);
    assert.ok(visibleBefore <= 10, "до раскрытия видно не больше 9 медиа и кнопка +N");
    await page.locator(".message-media-grid.count-many .message-media-more").click();
    await page.waitForFunction(() => document.querySelector(".message-media-grid.count-many")?.classList.contains("is-expanded"));
    const visibleAfter = await page.evaluate(() => [...document.querySelectorAll(".message-media-grid.count-many > *")]
      .filter((node) => getComputedStyle(node).display !== "none").length);
    assert.ok(visibleAfter >= 10, "после раскрытия должны отображаться все 10 медиа");
    const mediaOrder = await page.evaluate(() => {
      const grid = document.querySelector(".message-media-grid.count-2");
      const bubble = grid?.closest(".message-bubble");
      if (!bubble) return null;
      const children = [...bubble.children];
      return {
        grid: children.findIndex((node) => node.classList.contains("message-media-list")),
        text: children.findIndex((node) => node.classList.contains("message-text"))
      };
    });
    assert.ok(mediaOrder && mediaOrder.grid >= 0 && mediaOrder.text > mediaOrder.grid, "подпись должна находиться под медиа");

    await page.locator(".message-media-open").first().click();
    await page.waitForSelector("#viewerOverlay:not([hidden])");
    await page.waitForTimeout(3200);
    const hiddenChrome = await page.evaluate(() => ({
      hidden: document.getElementById("viewerOverlay").classList.contains("is-chrome-hidden"),
      visibility: getComputedStyle(document.getElementById("viewerClose")).visibility,
      actions: getComputedStyle(document.querySelector(".viewer-actions")).visibility
    }));
    assert.equal(hiddenChrome.hidden, true, "меню плеера должно скрываться после открытия медиа");
    assert.equal(hiddenChrome.visibility, "hidden");
    assert.equal(hiddenChrome.actions, "hidden");
    await page.mouse.move(220, 220);
    await page.waitForFunction(() => !document.getElementById("viewerOverlay").classList.contains("is-chrome-hidden"));
    await page.waitForTimeout(220);
    const visibleChrome = await page.evaluate(() => getComputedStyle(document.getElementById("viewerClose")).visibility);
    assert.equal(visibleChrome, "visible", "меню должно появляться при движении курсора");
    await page.click("#viewerClose");

    await page.click("#searchToggle");
    await page.waitForSelector("#globalSearchBar:not([hidden])");
    await page.fill("#messageSearchInput", "реакциями");
    await page.waitForSelector("#searchResults .search-result", { timeout: 15000 });
    assert.equal(await page.locator("#searchResults .search-result").count(), 1);
    assert.match(await page.locator("#searchResults .search-result").first().textContent(), /реакциями/);

    await page.fill("#messageSearchInput", "от:Борис");
    await page.waitForFunction(() => document.querySelectorAll("#searchResults .search-result").length === 3, null, { timeout: 15000 });
    assert.equal(await page.locator("#searchResults .search-result").count(), 3);

    await page.fill("#messageSearchInput", "есть:фото");
    await page.waitForFunction(() => document.querySelectorAll("#searchResults .search-result").length === 6, null, { timeout: 15000 });

    await page.fill("#messageSearchInput", "есть:видео");
    await page.waitForFunction(() => document.querySelectorAll("#searchResults .search-result").length === 3, null, { timeout: 15000 });

    await page.fill("#messageSearchInput", "дата:2024-03-12");
    await page.waitForFunction(() => document.querySelectorAll("#searchResults .search-result").length === 15, null, { timeout: 15000 });

    await page.fill("#messageSearchInput", "дата:2025-01");
    await page.waitForFunction(() => document.querySelector("#searchHeading")?.textContent?.includes("Ничего не найдено"), null, { timeout: 15000 });
    await page.fill("#messageSearchInput", "");
    await page.click("#closeSearch");

    const firstRow = page.locator(".message-row").first();
    await firstRow.hover();
    await firstRow.locator(".message-bookmark").click();
    await page.waitForFunction(() => Boolean(document.querySelector(".message-bookmark.is-bookmarked")));
    const bookmarks = await page.evaluate(() => JSON.parse(localStorage.getItem("telegram-archive-bookmarks") || "{}"));
    assert.ok(Object.values(bookmarks).some((ids) => ids.length === 1), "закладка должна сохраниться в localStorage");

    await page.click("#headerProfileButton");
    await page.waitForSelector("#chatInfoPopover:not([hidden])");
    assert.ok(await page.locator("#chatInfoPopover .profile-section").count() >= 7);
    await page.locator("#chatInfoPopover .profile-action", { hasText: "Избранное (1)" }).click();
    await page.waitForSelector("#searchResults .search-result", { timeout: 15000 });
    assert.equal(await page.locator("#searchResults .search-result").count(), 1);
    await page.click("#closeSearch");

    await page.evaluate(() => {
      const chat = getActiveChat();
      chat.previousReadIndex = 5;
      selectChat(chat.key);
    });
    await page.waitForSelector(".new-messages-divider", { timeout: 15000 });
    assert.match(await page.locator(".new-messages-divider").textContent(), /Новые сообщения/);

    const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.click("#menuButton");
    await page.click("#themeToggle");
    await page.waitForFunction((previous) => document.documentElement.dataset.theme !== previous, initialTheme);

    await page.locator(".message-time").first().click();
    await page.waitForSelector("#datePickerPopover:not([hidden])");
    await page.keyboard.press("Escape");
    await page.waitForSelector("#datePickerPopover", { state: "hidden" });

    await page.click("#headerProfileButton");
    await page.waitForSelector("#chatInfoPopover:not([hidden])");
    await page.locator("#chatInfoPopover .profile-action", { hasText: "Все вложения" }).click();
    await page.waitForSelector("#mediaView:not([hidden])");
    assert.ok(await page.locator(".media-card").count() >= 5, "медиасетка должна показать вложения из фикстуры");
    await page.waitForSelector('img[src^="archive-thumb:"]', { timeout: 20000 });
    assert.ok(await page.locator('img[src^="archive-thumb:"]').count() >= 1, "должна использоваться сгенерированная миниатюра");
    let thumbFiles = [];
    for (let attempt = 0; attempt < 100; attempt += 1) {
      try {
        thumbFiles = await fs.readdir(path.join(userData, "thumb-cache"));
      } catch {
        thumbFiles = [];
      }
      if (thumbFiles.some((name) => !name.endsWith(".tmp"))) break;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    assert.ok(thumbFiles.some((name) => !name.endsWith(".tmp")), "сгенерированная миниатюра должна кэшироваться");
    await page.click("#closeMedia");

    await app.evaluate(({ dialog }, filePath) => {
      dialog.showSaveDialog = async () => ({ canceled: false, filePath });
    }, exportPath);
    await page.click("#menuButton");
    await page.click("#menuExportChat");
    await page.waitForFunction(() => document.querySelector("#toast")?.textContent?.includes("сохранена"), null, { timeout: 15000 });
    const transcript = await fs.readFile(exportPath, "utf8");
    assert.match(transcript, /Чат: Проверочный чат/);
    assert.match(transcript, /Привет/);
    assert.match(transcript, /readme\.txt/);
    assert.match(transcript, /Реакции:/);
    assert.doesNotMatch(transcript, /Экспортный скрипт/);

    const position = await page.evaluate(() => {
      const chat = getActiveChat();
      saveStoredPosition(chat, 3);
      const restored = { ...chat, lastIndex: undefined };
      restoreStoredPosition(restored);
      return { index: restored.lastIndex, key: positionKeyForChat(chat), stored: localStorage.getItem("telegram-archive-positions") };
    });
    assert.equal(position.index, 3);
    assert.match(position.key, /Проверочный чат|telegram-export/);
    assert.ok(position.stored && position.stored.includes("\"index\":3"));
  } finally {
    await app.close();
    await fs.rm(userData, { recursive: true, force: true });
  }
});

test("UI: кэш разбора ускоряет повторное открытие", async () => {
  const userData = await makeUserData("archive-reader-cache-");
  let first;
  try {
    first = await launchReader(userData);
    await first.app.close();
    first = null;

    const cacheDirectory = path.join(userData, "parse-cache");
    const cacheFiles = (await fs.readdir(cacheDirectory)).filter((name) => name.endsWith(".json.gz"));
    assert.ok(cacheFiles.length >= 1, "после первого открытия должен появиться файл кэша");
    const cacheStat = await fs.stat(path.join(cacheDirectory, cacheFiles[0]));
    assert.ok(cacheStat.size > 0);

    const second = await launchReader(userData);
    try {
      assert.equal(await second.page.evaluate(() => document.documentElement.dataset.archiveSource), "cache");
      assert.equal(await second.page.evaluate(() => document.documentElement.dataset.archiveScan), "cache");
      assert.equal(await second.page.locator(".chat-row").count(), 1);
      assert.ok(await second.page.locator(".message-row").count() >= 7);
      const log = await fs.readFile(path.join(userData, "logs", "app.log"), "utf8");
      assert.match(log, /Кэш разбора использован/);
      const cleared = await second.page.evaluate(() => window.telegramArchive.clearParseCache());
      assert.ok(cleared.files >= 1);
      const remaining = (await fs.readdir(cacheDirectory)).filter((name) => name.endsWith(".json.gz"));
      assert.equal(remaining.length, 0);
    } finally {
      await second.app.close();
    }
  } finally {
    if (first) await first.app.close().catch(() => {});
    await fs.rm(userData, { recursive: true, force: true });
  }
});

test("UI: несколько архивов открываются вместе", async () => {
  const userData = await makeUserData("archive-reader-multi-");
  const archiveA = path.join(userData, "export-a");
  const archiveB = path.join(userData, "export-b");
  await fs.cp(FIXTURE, archiveA, { recursive: true });
  await fs.cp(FIXTURE, archiveB, { recursive: true });
  const app = await electron.launch({
    args: [
      ".",
      `--user-data-dir=${userData}`,
      `--open-folder=${archiveA}`,
      `--open-folder=${archiveB}`
    ],
    cwd: PROJECT_ROOT,
    env: { ...process.env, ELECTRON_DISABLE_SECURITY_WARNINGS: "1" }
  });
  try {
    const page = await app.firstWindow();
    await page.waitForFunction(() => document.querySelectorAll(".chat-row").length === 2, null, { timeout: 90000 });
    assert.equal(await page.locator(".chat-row").count(), 2);
    assert.match(await page.locator("#archiveCount").textContent(), /2/);
    assert.match(await page.locator("#archiveName").textContent(), /Открытые чаты/);
  } finally {
    await app.close();
    await fs.rm(userData, { recursive: true, force: true });
  }
});

test("UI: перетаскивание папки открывает архив", async () => {
  const userData = await makeUserData("archive-reader-drop-");
  const droppedArchive = path.join(userData, "dropped-export");
  await fs.cp(FIXTURE, droppedArchive, { recursive: true });
  const { app, page } = await launchReader(userData);
  try {
    await page.evaluate(() => {
      const input = document.createElement("input");
      input.type = "file";
      input.id = "dropInput";
      input.multiple = true;
      input.webkitdirectory = true;
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.append(input);
    });
    await page.setInputFiles("#dropInput", droppedArchive);
    await page.evaluate(() => {
      const input = document.getElementById("dropInput");
      const dataTransfer = new DataTransfer();
      for (const file of input.files) dataTransfer.items.add(file);
      document.body.dispatchEvent(new DragEvent("drop", {
        bubbles: true,
        cancelable: true,
        dataTransfer
      }));
    });
    await page.waitForFunction(() => document.querySelectorAll(".chat-row").length === 2, null, { timeout: 90000 });
    assert.equal(await page.locator(".chat-row").count(), 2);
  } finally {
    await app.close();
    await fs.rm(userData, { recursive: true, force: true });
  }
});

test("UI: HTML, PDF и пакетная выгрузка", async () => {
  const userData = await makeUserData("archive-reader-export-");
  const htmlPath = path.join(userData, "chat.html");
  const pdfPath = path.join(userData, "chat.pdf");
  const batchDirectory = path.join(userData, "batch");
  const batchMediaDirectory = path.join(userData, "batch-media");
  await fs.mkdir(batchDirectory);
  await fs.mkdir(batchMediaDirectory);
  const { app, page } = await launchReader(userData);
  try {
    await app.evaluate(({ dialog }, paths) => {
      dialog.showSaveDialog = async (_window, options) => {
        const extension = options?.filters?.[0]?.extensions?.[0];
        return { canceled: false, filePath: extension === "html" ? paths.htmlPath : paths.pdfPath };
      };
      let openCalls = 0;
      dialog.showOpenDialog = async () => {
        const target = openCalls === 0 ? paths.batchDirectory : paths.batchMediaDirectory;
        openCalls += 1;
        return { canceled: false, filePaths: [target] };
      };
    }, { htmlPath, pdfPath, batchDirectory, batchMediaDirectory });

    await page.click("#menuButton");
    await page.click("#menuExportHtml");
    await page.waitForFunction(() => document.querySelector("#toast")?.textContent?.includes("HTML-копия"), null, { timeout: 15000 });
    const html = await fs.readFile(htmlPath, "utf8");
    assert.match(html, /<article class="message/);
    assert.match(html, /Привет, &amp; добро пожаловать/);
    assert.doesNotMatch(html, /<script/i);

    await page.click("#menuButton");
    await page.click("#menuExportPdf");
    let pdfBuffer = null;
    for (let attempt = 0; attempt < 120; attempt += 1) {
      try {
        pdfBuffer = await fs.readFile(pdfPath);
        break;
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }
    assert.ok(pdfBuffer, "PDF-файл должен быть создан");
    assert.equal(pdfBuffer.subarray(0, 4).toString("ascii"), "%PDF");

    await page.click("#menuButton");
    await page.click("#menuExportAll");
    const batchFiles = await fs.readdir(batchDirectory);
    assert.equal(batchFiles.length, 1);
    assert.match(await fs.readFile(path.join(batchDirectory, batchFiles[0]), "utf8"), /Чат: Проверочный чат/);

    await page.click("#menuButton");
    await page.click("#menuExportAllFiles");
    await page.waitForFunction(() => document.querySelector("#toast")?.textContent?.includes("Вложений:"), null, { timeout: 30000 });
    const mediaFolders = await fs.readdir(batchMediaDirectory);
    assert.equal(mediaFolders.length, 1, "должна появиться папка чата");
    const chatFolder = path.join(batchMediaDirectory, mediaFolders[0]);
    const chatFiles = await fs.readdir(chatFolder);
    assert.ok(chatFiles.some((name) => name.endsWith(".txt")));
    assert.ok(chatFiles.includes("attachments"));
    assert.ok(await fs.stat(path.join(chatFolder, "attachments", "files", "readme.txt")));
    assert.ok(await fs.stat(path.join(chatFolder, "attachments", "photos", "real_photo.png")));
  } finally {
    await app.close();
    await fs.rm(userData, { recursive: true, force: true });
  }
});

test("UI: последний архив открывается при запуске по настройке", async () => {
  const userData = await makeUserData("archive-reader-autoopen-");
  let first;
  let second;
  try {
    first = await launchReader(userData);
    await first.page.click("#menuButton");
    await first.page.click("#autoOpenToggle");
    await first.page.waitForFunction(() => document.getElementById("autoOpenToggle")?.getAttribute("aria-pressed") === "true");
    const settings = JSON.parse(await fs.readFile(path.join(userData, "settings.json"), "utf8"));
    assert.equal(settings.autoOpenLast, true);
    await first.app.close();
    first = null;

    second = await launchReader(userData, { openFolder: false });
    assert.equal(await second.page.evaluate(() => document.documentElement.dataset.archiveSource), "cache");
    assert.equal(await second.page.locator(".chat-row").count(), 1);
  } finally {
    if (first) await first.app.close().catch(() => {});
    if (second) await second.app.close().catch(() => {});
    await fs.rm(userData, { recursive: true, force: true });
  }
});

test("UI: переключение языка интерфейса", async () => {
  const userData = await makeUserData("archive-reader-language-");
  const { app, page } = await launchReader(userData);
  try {
    await page.click("#menuButton");
    assert.equal((await page.locator("#menuOpenFolder span").textContent())?.trim(), "Открыть папку…");
    await page.click("#languageToggle");
    await page.waitForFunction(() => document.documentElement.lang === "en");
    assert.equal((await page.locator("#menuOpenFolder span").textContent())?.trim(), "Open folder…");
    await page.waitForFunction(() => document.querySelector("#headerChatStatus")?.textContent?.includes("messages"));
    await page.click("#languageToggle");
    await page.waitForFunction(() => document.documentElement.lang === "ru");
    assert.equal((await page.locator("#menuOpenFolder span").textContent())?.trim(), "Открыть папку…");
  } finally {
    await app.close();
    await fs.rm(userData, { recursive: true, force: true });
  }
});

test("UI: громкость открывается снизу и сохраняется", async () => {
  const userData = await makeUserData("archive-reader-volume-");
  let first;
  let second;
  try {
    first = await launchReader(userData);
    const voiceControl = first.page.locator(".voice-player .volume-control").first();
    await voiceControl.hover();
    const voicePosition = await voiceControl.evaluate((control) => {
      const button = control.querySelector(".volume-button").getBoundingClientRect();
      const popover = control.querySelector(".volume-popover");
      const rect = popover.getBoundingClientRect();
      return { top: rect.top, buttonBottom: button.bottom, opacity: Number(getComputedStyle(popover).opacity) };
    });
    assert.ok(voicePosition.opacity > 0.5, "поповер громкости должен появляться при наведении");
    assert.ok(voicePosition.top >= voicePosition.buttonBottom - 1, "громкость должна открываться снизу");

    await voiceControl.locator(".volume-range").evaluate((range) => {
      range.value = "35";
      range.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await first.page.waitForFunction(() => {
      const stored = JSON.parse(localStorage.getItem("telegram-archive-volumes") || "null");
      return stored && Math.abs(Number(stored.inline?.value) - 0.35) < 0.02;
    });

    await first.page.locator(".voice-play").first().click();
    await first.page.waitForSelector("#miniPlayer:not([hidden])", { timeout: 15000 });
    await first.page.hover(".mini-volume");
    const miniPosition = await first.page.evaluate(() => {
      const button = document.getElementById("miniMute").getBoundingClientRect();
      const popover = document.getElementById("miniVolumePopover");
      const rect = popover.getBoundingClientRect();
      return { top: rect.top, buttonBottom: button.bottom, opacity: Number(getComputedStyle(popover).opacity) };
    });
    assert.ok(miniPosition.opacity > 0.5, "поповер мини-плеера должен появляться при наведении");
    assert.ok(miniPosition.top >= miniPosition.buttonBottom - 1, "громкость мини-плеера должна открываться снизу");

    await first.app.close();
    first = null;

    second = await launchReader(userData);
    const restoredVolume = await second.page.evaluate(() => document.querySelector(".voice-player audio")?.volume);
    assert.ok(Math.abs(restoredVolume - 0.35) < 0.02, "громкость должна восстанавливаться, а не сбрасываться на 100%");

    const categories = await second.page.evaluate(() => {
      const video = document.createElement("video");
      const audio = document.createElement("audio");
      applyStoredVolume(video, "video");
      applyStoredVolume(audio, "inline");
      audio.volume = 0.5;
      audio.dispatchEvent(new Event("volumechange"));
      video.volume = 0.8;
      video.dispatchEvent(new Event("volumechange"));
      const voice = document.querySelector(".voice-player audio");
      const stored = JSON.parse(localStorage.getItem("telegram-archive-volumes") || "null");
      return {
        voice: voice?.volume,
        video: video.volume,
        inlineStored: stored?.inline?.value,
        videoStored: stored?.video?.value
      };
    });
    assert.ok(Math.abs(categories.voice - 0.5) < 0.02, "громкость голосовых должна применяться ко всем голосовым");
    assert.ok(Math.abs(categories.inlineStored - 0.5) < 0.02);
    assert.ok(Math.abs(categories.video - 0.8) < 0.02);
    assert.ok(Math.abs(categories.videoStored - 0.8) < 0.02, "у видео должна быть отдельная громкость");
  } finally {
    if (first) await first.app.close().catch(() => {});
    if (second) await second.app.close().catch(() => {});
    await fs.rm(userData, { recursive: true, force: true });
  }
});

