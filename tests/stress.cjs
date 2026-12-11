"use strict";

const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { _electron: electron } = require("playwright-core");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const MESSAGE_COUNT = Number(process.env.STRESS_MESSAGES || 100000);
const THRESHOLDS = {
  firstOpenMs: 90000,
  cacheOpenMs: 45000,
  renderedRows: 400,
  searchMs: 5000,
  jumpMs: 10000
};

function two(value) {
  return String(value).padStart(2, "0");
}

function messageDate(index) {
  const date = new Date(2024, 0, 1, 0, 0, 0);
  date.setMinutes(index);
  return `${two(date.getDate())}.${two(date.getMonth() + 1)}.${date.getFullYear()} ${two(date.getHours())}:${two(date.getMinutes())}:00 UTC+03:00`;
}

async function createArchive(directory) {
  const lines = [
    "<!doctype html>",
    '<html lang="ru"><head><meta charset="utf-8"><title>Messages</title></head><body>',
    '<div class="page_header"><div class="text bold">Стресс-чат</div></div>'
  ];
  const senders = ["Анна", "Борис", "Вера"];
  for (let index = 0; index < MESSAGE_COUNT; index += 1) {
    const number = index + 1;
    const sender = senders[index % senders.length];
    const media = index % 1000 === 0
      ? `<div class="media_wrap clearfix"><a class="photo_wrap" href="photos/photo_${number}.jpg"><img class="photo" src="photos/photo_${number}.jpg" alt="Фото ${number}"></a></div>`
      : "";
    lines.push(
      `<div class="message default clearfix" id="message${number}">`,
      '<div class="body">',
      `<div class="pull_right date details" title="${messageDate(index)}">${two(new Date(2024, 0, 1, 0, 0, 0).getHours())}:${two(index % 60)}</div>`,
      `<div class="from_name">${sender}</div>`,
      `<div class="text">Сообщение ${number}. Уникальное содержимое ${number}. Общий текст для проверки поиска.</div>`,
      media,
      "</div>",
      "</div>"
    );
  }
  lines.push("</body></html>");
  await fs.writeFile(path.join(directory, "messages.html"), lines.join("\n"), "utf8");
}

async function launch(folder, userData) {
  const started = Date.now();
  const app = await electron.launch({
    args: [".", `--user-data-dir=${userData}`, `--open-folder=${folder}`],
    cwd: PROJECT_ROOT,
    env: { ...process.env, ELECTRON_DISABLE_SECURITY_WARNINGS: "1" },
    timeout: 180000
  });
  const page = await app.firstWindow();
  await page.waitForSelector(".chat-row", { timeout: 180000 });
  const openMs = Date.now() - started;
  const stats = await page.evaluate(() => ({
    source: document.documentElement.dataset.archiveSource,
    messages: typeof getActiveChat === "function" && getActiveChat() ? getActiveChat().messages.length : 0,
    renderedRows: document.querySelectorAll("[data-index]").length,
    heapBytes: performance.memory?.usedJSHeapSize || 0
  }));
  return { app, page, openMs, stats };
}

async function main() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "archive-stress-"));
  const archive = path.join(root, "export");
  const userData = path.join(root, "profile");
  await fs.mkdir(archive);
  await createArchive(archive);
  const archiveBytes = (await fs.stat(path.join(archive, "messages.html"))).size;
  let first;
  let second;
  try {
    first = await launch(archive, userData);
    const firstOpenMs = first.openMs;
    const firstStats = first.stats;
    const indexStarted = Date.now();
    await first.page.waitForFunction(() => {
      const chat = typeof getActiveChat === "function" ? getActiveChat() : null;
      return Boolean(chat?.searchIndexReady);
    }, null, { timeout: 240000 });
    const indexMs = Date.now() - indexStarted;
    const search = await first.page.evaluate(() => {
      const started = performance.now();
      renderSearchResults("уникальное содержимое 50000");
      return {
        ms: performance.now() - started,
        results: document.querySelectorAll("#searchResults .search-result").length
      };
    });
    const jump = await first.page.evaluate(() => {
      const chat = getActiveChat();
      const started = performance.now();
      selectChat(chat.key, "message50000", 49999);
      return { ms: performance.now() - started, rows: document.querySelectorAll("[data-index]").length };
    });
    await first.page.evaluate(() => {
      if (typeof cancelJumpScroll === "function") cancelJumpScroll();
      document.getElementById("messageScroller").scrollTop = 0;
    });
    await first.page.waitForTimeout(900);
    const topIndex = await first.page.evaluate(() => Number(document.querySelector("[data-index]")?.dataset.index ?? -1));
    const scrollRows = await first.page.locator("[data-index]").count();
    await first.app.close();
    first = null;

    second = await launch(archive, userData);
    const secondOpenMs = second.openMs;
    const secondStats = second.stats;
    await second.app.close();
    second = null;

    const result = {
      messages: MESSAGE_COUNT,
      archiveMb: Number((archiveBytes / 1024 / 1024).toFixed(1)),
      firstOpenMs,
      firstSource: firstStats.source,
      firstMessages: firstStats.messages,
      firstRenderedRows: firstStats.renderedRows,
      firstHeapMb: Number((firstStats.heapBytes / 1024 / 1024).toFixed(1)),
      cacheOpenMs: secondOpenMs,
      cacheSource: secondStats.source,
      indexMs,
      searchMs: Number(search.ms.toFixed(1)),
      searchResults: search.results,
      jumpMs: Number(jump.ms.toFixed(1)),
      jumpRows: jump.rows,
      topIndex,
      scrollRows
    };
    const failures = [];
    if (firstOpenMs > THRESHOLDS.firstOpenMs) failures.push(`firstOpenMs ${firstOpenMs}`);
    if (secondOpenMs > THRESHOLDS.cacheOpenMs) failures.push(`cacheOpenMs ${secondOpenMs}`);
    if (firstStats.renderedRows > THRESHOLDS.renderedRows) failures.push(`renderedRows ${firstStats.renderedRows}`);
    if (search.ms > THRESHOLDS.searchMs) failures.push(`searchMs ${search.ms.toFixed(1)}`);
    if (jump.ms > THRESHOLDS.jumpMs) failures.push(`jumpMs ${jump.ms.toFixed(1)}`);
    if (topIndex !== 0) failures.push(`topIndex ${topIndex}`);
    if (scrollRows > THRESHOLDS.renderedRows) failures.push(`scrollRows ${scrollRows}`);
    console.log(JSON.stringify(result, null, 2));
    if (failures.length) {
      console.error(`STRESS FAILED: ${failures.join(", ")}`);
      process.exitCode = 1;
    } else {
      console.log("STRESS OK");
    }
  } finally {
    if (first) await first.app.close().catch(() => {});
    if (second) await second.app.close().catch(() => {});
    await fs.rm(root, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
