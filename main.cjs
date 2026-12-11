"use strict";

const { app, BrowserWindow, dialog, Menu, ipcMain, protocol, shell, session, nativeImage } = require("electron");
const { Worker } = require("node:worker_threads");
const fs = require("node:fs/promises");
const { createReadStream, constants, watch } = require("node:fs");
const { Readable } = require("node:stream");
const path = require("node:path");
const crypto = require("node:crypto");
const zlib = require("node:zlib");
const { promisify } = require("node:util");
const { pathToFileURL } = require("node:url");
const { spawn } = require("node:child_process");

const gzip = promisify(zlib.gzip);
const gunzip = promisify(zlib.gunzip);

function findArgument(prefix) {
  const argument = process.argv.find((item) => item.startsWith(prefix));
  return argument ? argument.slice(prefix.length) : "";
}

const cliUserData = findArgument("--user-data-dir=");
if (cliUserData) {
  try {
    app.setPath("userData", path.resolve(cliUserData));
  } catch (error) {
    console.warn("Не удалось задать папку данных:", error.message);
  }
}
let pendingOpenFolders = process.argv
  .filter((item) => item.startsWith("--open-folder="))
  .map((item) => item.slice("--open-folder=".length))
  .filter(Boolean);

protocol.registerSchemesAsPrivileged([{
  scheme: "archive",
  privileges: {
    standard: true,
    secure: true,
    supportFetchAPI: true,
    corsEnabled: true,
    stream: true
  }
}, {
  scheme: "archive-thumb",
  privileges: {
    standard: true,
    secure: true,
    supportFetchAPI: true,
    corsEnabled: true,
    stream: true
  }
}]);

const PAGE_NAME = /^messages(?:\d+)?\.html?$/i;
const MAX_RECENTS = 8;
const archives = new Map();
let mainWindow = null;
let lastArchiveRoots = [];
let devReloadInProgress = false;
let recentFolders = [];
let appSettings = { autoOpenLast: false, language: "ru" };

function fileKey(value) {
  const normalized = String(value || "").replace(/\\/g, "/");
  return process.platform === "win32" || process.platform === "darwin"
    ? normalized.toLocaleLowerCase("en-US")
    : normalized;
}

function isWithin(parent, candidate) {
  const relative = path.relative(parent, candidate);
  return relative === "" || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative));
}

function cleanRelativePath(value) {
  let decoded;
  try {
    decoded = decodeURIComponent(String(value || ""));
  } catch {
    throw new Error("Некорректный путь к файлу.");
  }
  const normalized = decoded.replace(/\\/g, "/");
  const segments = [];
  for (const segment of normalized.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === ".." || segment.includes("\0")) throw new Error("Недопустимый путь к файлу.");
    segments.push(segment);
  }
  if (!segments.length) throw new Error("Путь к файлу не указан.");
  return segments.join("/");
}

function mediaType(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const types = {
    ".avif": "image/avif", ".bmp": "image/bmp", ".gif": "image/gif", ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp",
    ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".ogg": "audio/ogg", ".oga": "audio/ogg",
    ".opus": "audio/ogg", ".wav": "audio/wav", ".flac": "audio/flac", ".aac": "audio/aac",
    ".mp4": "video/mp4", ".m4v": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime",
    ".pdf": "application/pdf", ".txt": "text/plain; charset=utf-8", ".html": "text/html; charset=utf-8",
    ".htm": "text/html; charset=utf-8", ".json": "application/json", ".zip": "application/zip"
  };
  return types[extension] || "application/octet-stream";
}

function safeExportName(value, fallback) {
  const base = String(value || "")
    .replace(/\\/g, "/")
    .split("/")
    .pop()
    .replace(/[\u0000-\u001f<>:"|?*]/g, "_")
    .replace(/[. ]+$/g, "")
    .trim();
  if (!base) return fallback;
  const extension = path.extname(base);
  const stem = (extension ? base.slice(0, -extension.length) : base).slice(0, 120).trim();
  return stem ? `${stem}${extension}` : fallback;
}

async function scanExportFolder(folderPath) {
  const selectedPath = path.resolve(folderPath);
  const root = await fs.realpath(selectedPath);
  const rootStat = await fs.stat(root);
  if (!rootStat.isDirectory()) throw new Error("Выберите папку с HTML-экспортом Telegram Desktop.");

  const files = [];
  const directories = [{ path: "", mtimeMs: rootStat.mtimeMs }];
  async function walk(directory, relativeDirectory = "", isRoot = false) {
    let children;
    try {
      children = await fs.readdir(directory, { withFileTypes: true });
      const directoryStat = await fs.stat(directory);
      if (!isRoot) directories.push({ path: relativeDirectory, mtimeMs: directoryStat.mtimeMs });
    } catch (error) {
      if (isRoot) throw error;
      console.warn("Пропускаю недоступную папку экспорта:", relativeDirectory);
      return;
    }
    for (const child of children) {
      const absolute = path.join(directory, child.name);
      const relative = relativeDirectory ? `${relativeDirectory}/${child.name}` : child.name;
      if (child.isSymbolicLink()) continue;
      if (child.isDirectory()) {
        await walk(absolute, relative, false);
      } else if (child.isFile()) {
        try {
          const stat = await fs.stat(absolute);
          files.push({
            path: relative.replace(/\\/g, "/"),
            size: stat.size,
            mtimeMs: stat.mtimeMs,
            type: mediaType(absolute)
          });
        } catch {
          // Files disappearing during a read-only scan are treated as missing attachments.
        }
      }
    }
  }
  await walk(root, "", true);

  const htmlPaths = files
    .filter((file) => PAGE_NAME.test(path.posix.basename(file.path)))
    .map((file) => file.path)
    .sort((a, b) => a.localeCompare(b, "ru", { numeric: true, sensitivity: "base" }));

  if (!htmlPaths.length) {
    throw new Error("В выбранной папке не найдены messages.html или messages2.html. Выберите папку экспорта Telegram Desktop.");
  }

  return {
    root,
    name: path.basename(root) || "Архив Telegram",
    files,
    htmlPaths,
    directories
  };
}

function runParser(archive, archiveId) {
  return new Promise((resolve, reject) => {
    const workerPath = app.isPackaged
      ? path.join(process.resourcesPath, "app.asar.unpacked", "parser-worker.js")
      : path.join(__dirname, "parser-worker.js");
    const worker = new Worker(workerPath, {
      workerData: {
        mode: "node",
        rootDir: archive.root,
        htmlPaths: archive.htmlPaths,
        fileMetadata: archive.files,
        archiveName: archive.name
      }
    });
    let completed = false;

    worker.on("message", (message) => {
      if (message?.type === "progress") {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send("archive:progress", message);
        }
        return;
      }
      if (message?.type === "result") {
        completed = true;
        resolve({
          ...message.payload,
          archiveId,
          archiveName: archive.name,
          archiveRoot: archive.root
        });
        worker.terminate().catch(() => {});
        return;
      }
      if (message?.type === "error") {
        completed = true;
        reject(new Error(message.message || "Не удалось разобрать HTML-экспорт."));
        worker.terminate().catch(() => {});
      }
    });
    worker.on("error", (error) => {
      if (!completed) {
        completed = true;
        reject(error);
      }
    });
    worker.on("exit", (code) => {
      if (!completed) {
        completed = true;
        reject(new Error(`Поток разбора экспорта завершился без результата (код ${code}).`));
      }
    });
  });
}

function recentId(folderPath) {
  const canonical = process.platform === "win32" ? folderPath.toLocaleLowerCase("en-US") : folderPath;
  return crypto.createHash("sha256").update(canonical).digest("hex").slice(0, 20);
}

const CACHE_VERSION = 1;
const SCAN_CACHE_VERSION = 1;
const MAX_CACHE_FILES = 8;
const MAX_CACHE_BYTES = 256 * 1024 * 1024;
const MAX_LOG_BYTES = 1024 * 1024;
let parserFingerprintPromise = null;
let logQueue = Promise.resolve();

function logFilePath() {
  return path.join(app.getPath("userData"), "logs", "app.log");
}

async function writeLog(level, message) {
  try {
    const filePath = logFilePath();
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    try {
      const stat = await fs.stat(filePath);
      if (stat.size > MAX_LOG_BYTES) {
        await fs.rm(`${filePath}.old`, { force: true }).catch(() => {});
        await fs.rename(filePath, `${filePath}.old`);
      }
    } catch {
      // The log file is created on the first write.
    }
    const line = `${new Date().toISOString()} [${String(level || "info").toUpperCase()}] ${String(message || "").slice(0, 4000)}\n`;
    await fs.appendFile(filePath, line, "utf8");
  } catch {
    // Diagnostics must never break the application.
  }
}

function logEvent(level, message) {
  logQueue = logQueue.then(() => writeLog(level, message)).catch(() => {});
  return logQueue;
}

function parseCacheDirectory() {
  return path.join(app.getPath("userData"), "parse-cache");
}

function scanCacheDirectory() {
  return path.join(app.getPath("userData"), "scan-cache");
}

function scanManifestPath(root) {
  return path.join(scanCacheDirectory(), `${recentId(root)}.json.gz`);
}

async function readScanManifest(root) {
  try {
    const cached = JSON.parse((await gunzip(await fs.readFile(scanManifestPath(root)))).toString("utf8"));
    if (cached?.version !== SCAN_CACHE_VERSION
      || cached.root !== root
      || !Array.isArray(cached.files)
      || !Array.isArray(cached.htmlPaths)
      || !Array.isArray(cached.directories)) {
      return null;
    }
    return cached;
  } catch {
    return null;
  }
}

async function writeScanManifest(details) {
  try {
    await fs.mkdir(scanCacheDirectory(), { recursive: true });
    const rootStat = await fs.stat(details.root);
    const manifest = {
      version: SCAN_CACHE_VERSION,
      root: details.root,
      name: details.name,
      rootMtimeMs: rootStat.mtimeMs,
      directories: details.directories || [{ path: "", mtimeMs: rootStat.mtimeMs }],
      htmlFiles: details.files
        .filter((file) => PAGE_NAME.test(path.posix.basename(file.path)))
        .map((file) => ({ path: file.path, size: file.size, mtimeMs: file.mtimeMs })),
      files: details.files,
      htmlPaths: details.htmlPaths,
      savedAt: Date.now()
    };
    const compressed = await gzip(Buffer.from(JSON.stringify(manifest), "utf8"), { level: 6 });
    const filePath = scanManifestPath(details.root);
    const temporaryPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
    await fs.writeFile(temporaryPath, compressed);
    await fs.rename(temporaryPath, filePath);
  } catch (error) {
    void logEvent("warn", `Не удалось сохранить кэш сканирования: ${error.message}`);
  }
}

async function scanManifestIsValid(manifest, root) {
  try {
    const rootStat = await fs.stat(root);
    if (Math.round(rootStat.mtimeMs) !== Math.round(manifest.rootMtimeMs)) return false;
    for (const directory of manifest.directories) {
      if (!directory.path) continue;
      const stat = await fs.stat(path.join(root, ...directory.path.split("/")));
      if (Math.round(stat.mtimeMs) !== Math.round(directory.mtimeMs)) return false;
    }
    for (const htmlFile of manifest.htmlFiles) {
      const stat = await fs.stat(path.join(root, ...htmlFile.path.split("/")));
      if (stat.size !== htmlFile.size || Math.round(stat.mtimeMs) !== Math.round(htmlFile.mtimeMs)) return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function scanExportFolderFast(folderPath) {
  const root = await fs.realpath(path.resolve(folderPath));
  const rootStat = await fs.stat(root);
  if (!rootStat.isDirectory()) throw new Error("Выберите папку с HTML-экспортом Telegram Desktop.");
  const manifest = await readScanManifest(root);
  if (manifest && await scanManifestIsValid(manifest, root)) {
    void logEvent("info", `Быстрое сканирование из кэша: ${manifest.name}`);
    return {
      root,
      name: manifest.name,
      files: manifest.files,
      htmlPaths: manifest.htmlPaths,
      directories: manifest.directories,
      scanCached: true
    };
  }
  const details = await scanExportFolder(folderPath);
  await writeScanManifest(details);
  return { ...details, scanCached: false };
}

function parserFingerprint() {
  if (!parserFingerprintPromise) {
    parserFingerprintPromise = (async () => {
      const hash = crypto.createHash("sha256");
      hash.update(`parse-cache-v${CACHE_VERSION}\n${app.getVersion()}\n`);
      const files = app.isPackaged
        ? [
          path.join(process.resourcesPath, "app.asar.unpacked", "parser-worker.js"),
          path.join(process.resourcesPath, "app.asar.unpacked", "html-entities.js")
        ]
        : [path.join(__dirname, "parser-worker.js"), path.join(__dirname, "html-entities.js")];
      for (const filePath of files) {
        try {
          hash.update(await fs.readFile(filePath));
        } catch {
          hash.update(filePath);
        }
      }
      return hash.digest("hex");
    })();
  }
  return parserFingerprintPromise;
}

function archiveSignature(details) {
  const hash = crypto.createHash("sha256");
  hash.update(details.root);
  const files = [...details.files].sort((a, b) => a.path.localeCompare(b.path));
  for (const file of files) {
    hash.update(`${file.path}\u0000${file.size}\u0000${Math.round(Number(file.mtimeMs) || 0)}\n`);
  }
  return hash.digest("hex");
}

function parseCachePath(details, signature) {
  return path.join(parseCacheDirectory(), `${recentId(details.root)}-${signature.slice(0, 24)}.json.gz`);
}

async function readParseCache(details, signature) {
  try {
    const compressed = await fs.readFile(parseCachePath(details, signature));
    const cached = JSON.parse((await gunzip(compressed)).toString("utf8"));
    if (cached?.version !== CACHE_VERSION
      || cached.parser !== await parserFingerprint()
      || cached.signature !== signature
      || cached.root !== details.root
      || !Array.isArray(cached.payload?.chats)) {
      return null;
    }
    return cached.payload;
  } catch {
    return null;
  }
}

async function pruneParseCache() {
  let names;
  try {
    names = await fs.readdir(parseCacheDirectory());
  } catch {
    return;
  }
  const files = [];
  for (const name of names) {
    const filePath = path.join(parseCacheDirectory(), name);
    if (name.endsWith(".tmp")) {
      try {
        const stat = await fs.stat(filePath);
        if (Date.now() - stat.mtimeMs > 60 * 60 * 1000) await fs.rm(filePath, { force: true });
      } catch {
        // Temporary cache files are cleaned best-effort.
      }
      continue;
    }
    if (!name.endsWith(".json.gz")) continue;
    try {
      const stat = await fs.stat(filePath);
      files.push({ filePath, size: stat.size, mtimeMs: stat.mtimeMs });
    } catch {
      // A cache file removed concurrently is simply skipped.
    }
  }
  files.sort((a, b) => b.mtimeMs - a.mtimeMs);
  let total = 0;
  for (let index = 0; index < files.length; index += 1) {
    total += files[index].size;
    if (index >= MAX_CACHE_FILES || total > MAX_CACHE_BYTES) {
      try {
        await fs.rm(files[index].filePath, { force: true });
      } catch {
        // Cache pruning is best-effort.
      }
    }
  }
}

async function writeParseCache(details, signature, payload) {
  try {
    const directory = parseCacheDirectory();
    await fs.mkdir(directory, { recursive: true });
    const filePath = parseCachePath(details, signature);
    const cachePayload = {
      version: CACHE_VERSION,
      parser: await parserFingerprint(),
      signature,
      root: details.root,
      name: details.name,
      savedAt: Date.now(),
      payload: {
        chats: payload.chats,
        fileCount: payload.fileCount,
        messageCount: payload.messageCount,
        skippedFiles: payload.skippedFiles
      }
    };
    const compressed = await gzip(Buffer.from(JSON.stringify(cachePayload), "utf8"), { level: 6 });
    const temporaryPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
    await fs.writeFile(temporaryPath, compressed);
    await fs.rename(temporaryPath, filePath);
    await pruneParseCache();
    void logEvent("info", `Кэш разбора сохранён: ${details.name} (${(compressed.length / 1024 / 1024).toFixed(1)} МБ)`);
    return true;
  } catch (error) {
    void logEvent("warn", `Не удалось сохранить кэш разбора: ${error.message}`);
    return false;
  }
}

async function clearParseCache() {
  let files = 0;
  let bytes = 0;
  for (const directory of [parseCacheDirectory(), scanCacheDirectory()]) {
    let names;
    try {
      names = await fs.readdir(directory);
    } catch {
      continue;
    }
    for (const name of names) {
      if (!/\.json\.gz(?:\.\d+\.[a-f0-9]+)?\.tmp$/.test(name) && !name.endsWith(".json.gz")) continue;
      const filePath = path.join(directory, name);
      try {
        const stat = await fs.stat(filePath);
        bytes += stat.size;
        await fs.rm(filePath, { force: true });
        files += 1;
      } catch {
        // A file removed concurrently is already gone.
      }
    }
  }
  void logEvent("info", `Кэш разбора и сканирования очищен: файлов ${files}, ${bytes} байт`);
  return { files, bytes };
}

const THUMB_MAX_FILES = 6000;
const THUMB_MAX_BYTES = 512 * 1024 * 1024;
let lastThumbPrune = 0;

function thumbCacheDirectory() {
  return path.join(app.getPath("userData"), "thumb-cache");
}

function thumbExtension(filePath) {
  return /\.(?:png|webp|gif|avif|bmp)$/i.test(filePath) ? ".png" : ".jpg";
}

function thumbCachePath(file, stat) {
  const hash = crypto.createHash("sha256")
    .update(`${file.archive.root}\u0000${file.cleanPath}\u0000${stat.size}\u0000${stat.mtimeMs}\u0000${THUMB_MAX_FILES}`)
    .digest("hex");
  return path.join(thumbCacheDirectory(), `${hash}${thumbExtension(file.absolutePath)}`);
}

async function pruneThumbCache(force = false) {
  if (!force && Date.now() - lastThumbPrune < 10 * 60 * 1000) return;
  lastThumbPrune = Date.now();
  let names;
  try {
    names = await fs.readdir(thumbCacheDirectory());
  } catch {
    return;
  }
  const files = [];
  for (const name of names) {
    const filePath = path.join(thumbCacheDirectory(), name);
    try {
      const stat = await fs.stat(filePath);
      files.push({ filePath, size: stat.size, mtimeMs: stat.mtimeMs });
    } catch {
      // Best-effort pruning.
    }
  }
  files.sort((a, b) => b.mtimeMs - a.mtimeMs);
  let total = 0;
  for (let index = 0; index < files.length; index += 1) {
    total += files[index].size;
    if (index >= THUMB_MAX_FILES || total > THUMB_MAX_BYTES) {
      try {
        await fs.rm(files[index].filePath, { force: true });
      } catch {
        // Best-effort pruning.
      }
    }
  }
}

async function generateThumbnail(file, targetPath) {
  let image = null;
  try {
    image = await nativeImage.createThumbnailFromPath(file.absolutePath, { width: 480, height: 480 });
  } catch {
    image = null;
  }
  if (!image || image.isEmpty()) image = nativeImage.createFromPath(file.absolutePath);
  if (!image || image.isEmpty()) return null;
  const size = image.getSize();
  if (size.width > 480 || size.height > 480) {
    const scale = 480 / Math.max(size.width, size.height);
    image = image.resize({
      width: Math.max(1, Math.round(size.width * scale)),
      height: Math.max(1, Math.round(size.height * scale)),
      quality: "good"
    });
  }
  const buffer = targetPath.endsWith(".png") ? image.toPNG() : image.toJPEG(80);
  if (!buffer?.length) return null;
  await fs.mkdir(thumbCacheDirectory(), { recursive: true });
  const temporaryPath = `${targetPath}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  await fs.writeFile(temporaryPath, buffer);
  await fs.rename(temporaryPath, targetPath);
  void pruneThumbCache();
  return buffer;
}

async function handleArchiveThumbRequest(request) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405 });
  }
  try {
    const url = new URL(request.url);
    const relativePath = cleanRelativePath(url.pathname.replace(/^\/+/, ""));
    const file = await resolveArchiveFile(url.hostname, relativePath);
    const type = mediaType(file.absolutePath);
    if (!type.startsWith("image/") && !type.startsWith("video/")) {
      return new Response("Thumbnail not available", { status: 415 });
    }
    const targetPath = thumbCachePath(file, file.stat);
    let buffer = null;
    try {
      buffer = await fs.readFile(targetPath);
    } catch {
      buffer = await generateThumbnail(file, targetPath);
    }
    if (!buffer?.length) return new Response("Thumbnail not available", { status: 404 });
    const contentType = targetPath.endsWith(".png") ? "image/png" : "image/jpeg";
    return new Response(request.method === "HEAD" ? null : buffer, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
        "Content-Length": String(buffer.length),
        "Content-Type": contentType,
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return new Response("Thumbnail not available", { status: 404 });
  }
}

async function openLogFile() {
  await logEvent("info", "Журнал открыт из меню «Помощь»");
  const error = await shell.openPath(logFilePath());
  if (error) throw new Error(error);
  return true;
}

async function showAboutDialog() {
  const detail = [
    `${trMain("Версия")} ${app.getVersion()}`,
    `Electron ${process.versions.electron}`,
    `Chromium ${process.versions.chrome}`,
    "",
    trMain("Локальное чтение HTML-экспорта Telegram Desktop."),
    trMain("Файлы не покидают компьютер.")
  ].join("\n");
  await dialog.showMessageBox(mainWindow, {
    type: "info",
    title: trMain("О программе"),
    message: trMain("Архив переписок"),
    detail,
    buttons: [trMain("Закрыть")]
  });
}

async function clearParseCacheWithDialog() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const { response } = await dialog.showMessageBox(mainWindow, {
    type: "question",
    buttons: [trMain("Очистить кэш"), trMain("Отмена")],
    defaultId: 1,
    cancelId: 1,
    noLink: true,
    message: trMain("Очистить кэш разбора архивов?"),
    detail: trMain("Кэш ускоряет повторное открытие чатов. После очистки архивы будут разобраны заново. Исходные файлы экспорта не затрагиваются.")
  });
  if (response !== 0) return;
  const result = await clearParseCache();
  await dialog.showMessageBox(mainWindow, {
    type: "info",
    title: trMain("Кэш разбора"),
    message: trMain("Кэш очищен."),
    detail: `${trMain("Удалено файлов:")} ${result.files}. ${trMain("Освобождено:")} ${(result.bytes / 1024 / 1024).toFixed(1)} МБ.`,
    buttons: [trMain("Закрыть")]
  });
}

async function openLogFromMenu() {
  try {
    await openLogFile();
  } catch (error) {
    await dialog.showMessageBox(mainWindow, {
      type: "error",
      title: "Журнал ошибок",
      message: "Не удалось открыть журнал.",
      detail: error.message || logFilePath(),
      buttons: ["Закрыть"]
    });
  }
}


async function writeRecents() {
  const filePath = path.join(app.getPath("userData"), "recent-folders.json");
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(recentFolders, null, 2), "utf8");
}

async function loadRecents() {
  try {
    const contents = await fs.readFile(path.join(app.getPath("userData"), "recent-folders.json"), "utf8");
    const parsed = JSON.parse(contents);
    recentFolders = Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item.path === "string").slice(0, MAX_RECENTS)
      : [];
  } catch {
    recentFolders = [];
  }
}

function settingsFilePath() {
  return path.join(app.getPath("userData"), "settings.json");
}

async function loadSettings() {
  try {
    const parsed = JSON.parse(await fs.readFile(settingsFilePath(), "utf8"));
    appSettings = {
      autoOpenLast: Boolean(parsed?.autoOpenLast),
      language: parsed?.language === "en" ? "en" : "ru"
    };
  } catch {
    appSettings = { autoOpenLast: false, language: "ru" };
  }
}

async function writeSettings() {
  try {
    await fs.mkdir(path.dirname(settingsFilePath()), { recursive: true });
    await fs.writeFile(settingsFilePath(), JSON.stringify(appSettings, null, 2), "utf8");
  } catch (error) {
    void logEvent("warn", `Не удалось сохранить настройки: ${error.message}`);
  }
}

async function setAutoOpenLast(value) {
  appSettings.autoOpenLast = Boolean(value);
  await writeSettings();
  buildApplicationMenu();
  mainWindow?.webContents.send("app:settings-changed", { autoOpenLast: appSettings.autoOpenLast, language: appSettings.language });
  return appSettings.autoOpenLast;
}

const MAIN_EN = {
  "Файл": "File",
  "Правка": "Edit",
  "Вид": "View",
  "Помощь": "Help",
  "Открыть папку с чатом…": "Open chat folder…",
  "Недавние": "Recent",
  "Нет недавних папок": "No recent folders",
  "Очистить недавние": "Clear recent",
  "Экспортировать чат в текст…": "Export chat as text…",
  "Экспортировать чат в HTML…": "Export chat as HTML…",
  "Экспортировать чат в PDF…": "Export chat as PDF…",
  "Экспортировать все чаты…": "Export all chats…",
  "Экспортировать все чаты с вложениями…": "Export all chats with attachments…",
  "Закрыть все чаты": "Close all chats",
  "Удалить приложение…": "Uninstall application…",
  "Закрыть окно": "Close window",
  "Выход": "Quit",
  "Отменить": "Undo",
  "Повторить": "Redo",
  "Вырезать": "Cut",
  "Копировать": "Copy",
  "Вставить": "Paste",
  "Выбрать всё": "Select all",
  "Переключить тему": "Toggle theme",
  "Открывать последний архив при запуске": "Open the last archive on startup",
  "Перезагрузить": "Reload",
  "Обычный размер": "Actual size",
  "Увеличить": "Zoom in",
  "Уменьшить": "Zoom out",
  "Инструменты разработчика": "Developer tools",
  "Открыть журнал ошибок": "Open error log",
  "Очистить кэш разбора…": "Clear parse cache…",
  "О программе": "About",
  "Очистить кэш": "Clear cache",
  "Отмена": "Cancel",
  "Закрыть": "Close",
  "Удалить приложение": "Uninstall application",
  "Архив переписок": "Chat Archive",
  "Очистить кэш разбора архивов?": "Clear the archive parse cache?",
  "Кэш ускоряет повторное открытие чатов. После очистки архивы будут разобраны заново. Исходные файлы экспорта не затрагиваются.": "The cache makes reopening chats faster. After clearing, archives will be parsed again. Source export files are not affected.",
  "Кэш очищен.": "Cache cleared.",
  "Кэш разбора": "Parse cache",
  "Удалено файлов:": "Files removed:",
  "Освобождено:": "Freed:",
  "Журнал ошибок": "Error log",
  "Не удалось открыть журнал.": "Could not open the log.",
  "Локальное чтение HTML-экспорта Telegram Desktop.": "Local reading of Telegram Desktop HTML exports.",
  "Файлы не покидают компьютер.": "Files never leave your computer.",
  "Версия": "Version",
  "Светлая тема": "Light theme",
  "Тёмная тема": "Dark theme",
  "Открыть папку с HTML-экспортом Telegram": "Open Telegram HTML export folder",
  "Экспортировать чат в текст": "Export chat as text",
  "Экспортировать чат в HTML": "Export chat as HTML",
  "Экспортировать чат в PDF": "Export chat as PDF",
  "Текстовый файл": "Text file",
  "HTML-файл": "HTML file",
  "PDF-файл": "PDF file",
  "Экспортировать": "Export",
  "Выберите папку для выгрузки чатов": "Choose a folder for the chat export",
  "Экспортировать сюда": "Export here",
  "Сохранить копию вложения": "Save attachment copy",
  "Сохранить копию": "Save copy"
};

function trMain(value) {
  if (appSettings.language !== "en") return value;
  return MAIN_EN[value] || value;
}

async function setLanguage(language) {
  appSettings.language = language === "en" ? "en" : "ru";
  await writeSettings();
  buildApplicationMenu();
  mainWindow?.webContents.send("app:language-changed", appSettings.language);
  return appSettings.language;
}

async function rememberFolder(folderPath, name) {
  const entry = { id: recentId(folderPath), path: folderPath, name };
  recentFolders = [entry, ...recentFolders.filter((item) => item.id !== entry.id)].slice(0, MAX_RECENTS);
  try {
    await writeRecents();
  } catch (error) {
    console.warn("Не удалось сохранить список недавних папок:", error);
  }
  buildApplicationMenu();
}

async function openFolder(folderPath) {
  const startedAt = Date.now();
  const details = await scanExportFolderFast(folderPath);
  if (!lastArchiveRoots.includes(details.root)) {
    lastArchiveRoots = [...lastArchiveRoots, details.root].slice(-8);
  }
  const archiveId = crypto.randomUUID();
  const archive = {
    id: archiveId,
    root: details.root,
    name: details.name,
    files: details.files,
    filePaths: new Map(details.files.map((file) => [fileKey(file.path), file.path]))
  };
  archives.set(archiveId, archive);
  while (archives.size > 6) archives.delete(archives.keys().next().value);

  const signature = archiveSignature(details);
  let parsed = await readParseCache(details, signature);
  const fromCache = Boolean(parsed);
  if (fromCache) {
    void logEvent("info", `Кэш разбора использован: ${details.name}`);
  } else {
    try {
      parsed = await runParser({ ...details, name: details.name }, archiveId);
    } catch (error) {
      archives.delete(archiveId);
      throw error;
    }
    await writeParseCache(details, signature, parsed);
  }
  parsed = {
    ...parsed,
    archiveId,
    archiveName: details.name,
    archiveRoot: details.root,
    fromCache,
    scanCached: Boolean(details.scanCached)
  };

  await rememberFolder(details.root, details.name);
  void logEvent("info", `Архив открыт${fromCache ? " из кэша" : ""}: ${details.name}; сообщений ${parsed.messageCount || 0}; ${Date.now() - startedAt} мс`);
  return parsed;
}

async function openRecentAndNotify(id) {
  const entry = recentFolders.find((item) => item.id === id);
  if (!entry || !mainWindow || mainWindow.isDestroyed()) return;
  mainWindow.webContents.send("archive:opening-recent", entry.name);
  try {
    const result = await openFolder(entry.path);
    mainWindow.webContents.send("archive:opened-recent", result);
  } catch (error) {
    mainWindow.webContents.send("archive:open-error", error.message || "Не удалось открыть недавнюю папку.");
  }
}

async function uninstallApplication() {
  if (!app.isPackaged) {
    await dialog.showMessageBox(mainWindow, {
      type: "info",
      title: "Удаление приложения",
      message: "Удаление доступно только для установленной версии.",
      detail: "Запустите установщик из папки dist, установите приложение и используйте эту команду из установленной копии."
    });
    return;
  }
  if (process.platform !== "win32") {
    await dialog.showMessageBox(mainWindow, {
      type: "info",
      title: "Удаление приложения",
      message: "Удалите приложение средствами системы.",
      detail: "Перетащите программу в корзину или удалите её через настройки системы."
    });
    return;
  }

  const installDir = path.dirname(app.getPath("exe"));
  let entries = [];
  try {
    entries = await fs.readdir(installDir);
  } catch {
    entries = [];
  }
  const uninstaller = entries.find((name) => /^uninstall.*\.exe$/i.test(name));
  if (!uninstaller) {
    await dialog.showMessageBox(mainWindow, {
      type: "error",
      title: "Удаление приложения",
      message: "Не удалось найти деинсталлятор.",
      detail: "Приложение можно удалить через «Параметры → Приложения → Архив Telegram»."
    });
    return;
  }

  const { response } = await dialog.showMessageBox(mainWindow, {
    type: "warning",
    buttons: ["Удалить приложение", "Отмена"],
    defaultId: 1,
    cancelId: 1,
    title: "Удаление приложения",
    message: "Удалить «Архив Telegram»?",
    detail: "Программа будет удалена с компьютера. Список недавних папок и настройки останутся. Ваши экспорты чатов не затрагиваются."
  });
  if (response !== 0) return;

  const uninstallerPath = path.join(installDir, uninstaller);
  try {
    const child = spawn(uninstallerPath, [], { detached: true, stdio: "ignore", cwd: installDir });
    child.unref();
  } catch (error) {
    await dialog.showMessageBox(mainWindow, {
      type: "error",
      title: "Удаление приложения",
      message: "Не удалось запустить деинсталлятор.",
      detail: error.message || "Удалите приложение через «Параметры → Приложения»."
    });
    return;
  }
  setTimeout(() => app.quit(), 400);
}

async function clearRecentFolders() {
  recentFolders = [];
  try {
    await writeRecents();
  } catch (error) {
    console.warn("Не удалось очистить список недавних папок:", error);
  }
  buildApplicationMenu();
  mainWindow?.webContents.send("archive:recents-cleared");
  return [];
}

function buildApplicationMenu() {
  const recentItems = recentFolders.map((item) => ({
    label: item.name,
    click: () => openRecentAndNotify(item.id)
  }));
  const recentMenu = recentFolders.length
    ? [
      ...recentItems,
      { type: "separator" },
      { label: "Очистить недавние", click: () => clearRecentFolders() }
    ]
    : [{ label: "Нет недавних папок", enabled: false }];

  const template = [
    {
      label: "Файл",
      submenu: [
        {
          label: "Открыть папку с чатом…",
          accelerator: "CmdOrCtrl+O",
          click: () => mainWindow?.webContents.send("app:open-folder")
        },
        { label: "Недавние", submenu: recentMenu },
        { type: "separator" },
        {
          label: "Экспортировать чат в текст…",
          accelerator: "CmdOrCtrl+E",
          click: () => mainWindow?.webContents.send("app:export-chat")
        },
        {
          label: "Экспортировать чат в HTML…",
          click: () => mainWindow?.webContents.send("app:export-chat-html")
        },
        {
          label: "Экспортировать чат в PDF…",
          click: () => mainWindow?.webContents.send("app:export-chat-pdf")
        },
        {
          label: "Экспортировать все чаты…",
          click: () => mainWindow?.webContents.send("app:export-all-chats")
        },
        {
          label: "Экспортировать все чаты с вложениями…",
          click: () => mainWindow?.webContents.send("app:export-all-chats-with-attachments")
        },
        { type: "separator" },
        {
          label: "Закрыть все чаты",
          click: () => mainWindow?.webContents.send("app:clear-archive")
        },
        ...(app.isPackaged && process.platform === "win32"
          ? [
            { type: "separator" },
            { label: "Удалить приложение…", click: () => uninstallApplication() }
          ]
          : []),
        { type: "separator" },
        process.platform === "darwin" ? { role: "close", label: "Закрыть окно" } : { role: "quit", label: "Выход" }
      ]
    },
    {
      label: "Правка",
      submenu: [
        { role: "undo", label: "Отменить" },
        { role: "redo", label: "Повторить" },
        { type: "separator" },
        { role: "cut", label: "Вырезать" },
        { role: "copy", label: "Копировать" },
        { role: "paste", label: "Вставить" },
        { role: "selectAll", label: "Выбрать всё" }
      ]
    },
    {
      label: "Вид",
      submenu: [
        {
          label: "Переключить тему",
          click: () => mainWindow?.webContents.send("app:toggle-theme")
        },
        {
          label: "Открывать последний архив при запуске",
          type: "checkbox",
          checked: appSettings.autoOpenLast,
          click: (item) => setAutoOpenLast(item.checked)
        },
        { type: "separator" },
        { label: "Перезагрузить", accelerator: "F5", click: () => {
          if (!mainWindow || mainWindow.isDestroyed()) return;
          if (!app.isPackaged) devReloadInProgress = lastArchiveRoots.length > 0;
          mainWindow.webContents.reloadIgnoringCache();
        } },
        { role: "resetZoom", label: "Обычный размер" },
        { role: "zoomIn", label: "Увеличить" },
        { role: "zoomOut", label: "Уменьшить" },
        ...(app.isPackaged ? [] : [{ role: "toggleDevTools", label: "Инструменты разработчика" }])
      ]
    },
    {
      label: "Помощь",
      submenu: [
        { label: "Открыть журнал ошибок", click: () => openLogFromMenu() },
        { label: "Очистить кэш разбора…", click: () => clearParseCacheWithDialog() },
        ...(process.platform === "darwin"
          ? []
          : [
            { type: "separator" },
            { label: "О программе", click: () => showAboutDialog() }
          ])
      ]
    }
  ];

  if (process.platform === "darwin") {
    template.unshift({
      label: app.name,
      submenu: [
        { role: "about", label: trMain("О программе") },
        { type: "separator" },
        { role: "services", label: "Службы" },
        { type: "separator" },
        { role: "hide", label: "Скрыть" },
        { role: "hideOthers", label: "Скрыть остальные" },
        { role: "unhide", label: "Показать все" },
        { type: "separator" },
        { role: "quit", label: trMain("Выход") }
      ]
    });
  }

  localizeMenuTemplate(template);
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function localizeMenuTemplate(items) {
  for (const item of items) {
    if (!item) continue;
    if (typeof item.label === "string") item.label = trMain(item.label);
    if (Array.isArray(item.submenu)) localizeMenuTemplate(item.submenu);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 760,
    minHeight: 560,
    title: "Архив Telegram",
    icon: path.join(__dirname, "assets", "archive-icon.png"),
    backgroundColor: "#edefe9",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false
    }
  });

  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (url !== pathToFileURL(path.join(__dirname, "index.html")).href) event.preventDefault();
  });
  mainWindow.webContents.on("will-attach-webview", (event) => event.preventDefault());
  mainWindow.webContents.on("render-process-gone", (_event, details) => {
    void logEvent("error", `Процесс интерфейса завершился: ${details.reason} (код ${details.exitCode})`);
  });
  mainWindow.webContents.on("did-fail-load", (_event, code, description, url) => {
    void logEvent("error", `Страница не загрузилась: ${code} ${description} ${url}`);
  });
  mainWindow.loadFile(path.join(__dirname, "index.html"));
  mainWindow.webContents.on("did-finish-load", async () => {
    const hadPendingOpen = pendingOpenFolders.length > 0;
    if (pendingOpenFolders.length) {
      const folders = [...pendingOpenFolders];
      pendingOpenFolders = [];
      for (const folder of folders) {
        try {
          mainWindow.webContents.send("archive:opening-recent", path.basename(folder));
          const payload = await openFolder(folder);
          mainWindow.webContents.send("archive:opened-recent", payload);
        } catch (error) {
          mainWindow.webContents.send("archive:open-error", error.message || "Не удалось открыть папку из командной строки.");
        }
      }
    }
    if (!hadPendingOpen && !devReloadInProgress && appSettings.autoOpenLast && recentFolders[0]) {
      void openRecentAndNotify(recentFolders[0].id);
    }
    if (!devReloadInProgress || app.isPackaged) return;
    devReloadInProgress = false;
    if (!lastArchiveRoots.length) return;
    mainWindow.webContents.send("archive:opening-recent", "Переоткрываю чаты…");
    for (const root of [...lastArchiveRoots]) {
      try {
        const payload = await openFolder(root);
        mainWindow.webContents.send("archive:opened-recent", payload);
      } catch (error) {
        mainWindow.webContents.send("archive:open-error", error.message || `Не удалось переоткрыть ${path.basename(root)}.`);
      }
    }
  });
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

function setupDevReload() {
  if (app.isPackaged || !process.argv.includes("--dev")) return;
  const rendererFiles = ["index.html", "app.js", "style.css", "parser-worker.js", "html-entities.js"];
  const restartFiles = ["main.cjs", "preload.cjs", "package.json"];
  let timer = 0;
  const schedule = (file) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (restartFiles.includes(file)) {
        app.relaunch();
        app.exit(0);
        return;
      }
      if (!mainWindow || mainWindow.isDestroyed()) return;
      devReloadInProgress = true;
      mainWindow.webContents.reloadIgnoringCache();
    }, 220);
  };
  for (const file of [...rendererFiles, ...restartFiles]) {
    try {
      const watcher = watch(path.join(__dirname, file), () => schedule(file));
      watcher.on("error", () => {});
    } catch {
      // A missing optional file must not break the development mode.
    }
  }
  console.log("Dev mode: изменения интерфейса перезагружаются автоматически.");
}

async function resolveArchiveFile(archiveId, relativePath) {
  const archive = archives.get(String(archiveId || ""));
  if (!archive) throw new Error("Папка архива больше недоступна. Откройте её заново.");
  const cleanPath = cleanRelativePath(relativePath);
  const storedPath = archive.filePaths.get(fileKey(cleanPath));
  if (!storedPath) throw new Error("Файл отсутствует в выбранном экспорте.");
  const absolutePath = path.resolve(archive.root, ...storedPath.split("/"));
  if (!isWithin(archive.root, absolutePath)) throw new Error("Недопустимый путь к файлу.");
  const realPath = await fs.realpath(absolutePath);
  if (!isWithin(archive.root, realPath)) throw new Error("Файл находится за пределами экспорта.");
  const stat = await fs.stat(realPath);
  if (!stat.isFile()) throw new Error("Выбранный путь не является файлом.");
  return { archive, cleanPath: storedPath, absolutePath: realPath, stat };
}

async function handleArchiveRequest(request) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const url = new URL(request.url);
    const relativePath = cleanRelativePath(url.pathname.replace(/^\/+/, ""));
    const { archive, absolutePath, stat } = await resolveArchiveFile(url.hostname, relativePath);
    const contentType = mediaType(absolutePath);
    const baseHeaders = {
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff"
    };

    if (request.method === "HEAD") {
      return new Response(null, {
        status: 200,
        headers: { ...baseHeaders, "Content-Length": String(stat.size) }
      });
    }

    const range = request.headers.get("range");
    if (range) {
      const match = range.match(/^bytes=(\d*)-(\d*)$/i);
      if (!match) return new Response("Range not satisfiable", { status: 416 });
      let start = match[1] ? Number(match[1]) : 0;
      let end = match[2] ? Number(match[2]) : stat.size - 1;
      if (!match[1] && match[2]) {
        const suffix = Number(match[2]);
        start = Math.max(0, stat.size - suffix);
        end = stat.size - 1;
      }
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end < start || start >= stat.size) {
        return new Response("Range not satisfiable", {
          status: 416,
          headers: { "Content-Range": `bytes */${stat.size}` }
        });
      }
      end = Math.min(end, stat.size - 1);
      const stream = Readable.toWeb(createReadStream(absolutePath, { start, end }));
      return new Response(stream, {
        status: 206,
        headers: {
          ...baseHeaders,
          "Content-Length": String(end - start + 1),
          "Content-Range": `bytes ${start}-${end}/${stat.size}`
        }
      });
    }

    const stream = Readable.toWeb(createReadStream(absolutePath));
    return new Response(stream, {
      status: 200,
      headers: { ...baseHeaders, "Content-Length": String(stat.size) }
    });
  } catch (error) {
    const status = /absent|недоступна|отсутствует/i.test(error.message) ? 404 : 403;
    return new Response("Local archive resource unavailable", {
      status,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Content-Type-Options": "nosniff" }
    });
  }
}

ipcMain.handle("archive:choose-folder", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: trMain("Открыть папку с HTML-экспортом Telegram"),
    properties: ["openDirectory"]
  });
  if (result.canceled || !result.filePaths[0]) return null;
  return openFolder(result.filePaths[0]);
});

ipcMain.handle("archive:open-dropped-folder", async (_event, folderPath) => {
  if (typeof folderPath !== "string" || !path.isAbsolute(folderPath)) {
    throw new Error("Не удалось определить путь перетаскиваемой папки.");
  }
  let targetPath = folderPath;
  try {
    const stat = await fs.stat(folderPath);
    if (!stat.isDirectory()) targetPath = path.dirname(folderPath);
  } catch {
    throw new Error("Перетащенная папка недоступна.");
  }
  return openFolder(targetPath);
});

ipcMain.handle("archive:open-recent", async (_event, id) => {
  const recent = recentFolders.find((item) => item.id === id);
  if (!recent) throw new Error("Эта папка больше не находится в списке недавних.");
  return openFolder(recent.path);
});

ipcMain.handle("archive:get-recents", () =>
  recentFolders.map(({ id, name }) => ({ id, name })));

ipcMain.handle("archive:clear-recents", () => clearRecentFolders());

ipcMain.handle("archive:reset-open", () => {
  lastArchiveRoots = [];
  return true;
});

ipcMain.handle("app:confirm", async (_event, options) => {
  const message = String(options?.message || "Продолжить?");
  const detail = String(options?.detail || "");
  const confirmLabel = String(options?.confirmLabel || "Продолжить");
  const cancelLabel = String(options?.cancelLabel || "Отмена");
  if (!mainWindow || mainWindow.isDestroyed()) return false;
  const { response } = await dialog.showMessageBox(mainWindow, {
    type: options?.type === "warning" ? "warning" : "question",
    buttons: [confirmLabel, cancelLabel],
    defaultId: 0,
    cancelId: 1,
    noLink: true,
    message,
    detail
  });
  return response === 0;
});

ipcMain.handle("app:get-info", () => ({
  packaged: app.isPackaged,
  platform: process.platform,
  version: app.getVersion()
}));

ipcMain.handle("app:clear-cache", () => clearParseCache());

ipcMain.handle("app:get-settings", () => ({ autoOpenLast: appSettings.autoOpenLast, language: appSettings.language }));

ipcMain.handle("app:set-auto-open", (_event, value) => setAutoOpenLast(value));

ipcMain.handle("app:set-language", (_event, language) => setLanguage(language));

ipcMain.handle("app:open-log", () => openLogFile());

ipcMain.on("app:log", (_event, level, message) => {
  void logEvent(level === "error" ? "error" : "info", message);
});

ipcMain.handle("app:uninstall", () => uninstallApplication());

ipcMain.handle("archive:open-media", async (_event, archiveId, relativePath) => {
  const file = await resolveArchiveFile(archiveId, relativePath);
  const extension = path.extname(file.absolutePath).toLowerCase();
  const unsafeExtensions = new Set([
    ".app", ".appimage", ".appx", ".bash", ".bat", ".command", ".cmd", ".com", ".cjs",
    ".application", ".appref-ms", ".desktop", ".dmg", ".docm", ".dotm", ".exe", ".fish", ".hta",
    ".html", ".htm", ".ipa", ".jar", ".js", ".jse", ".lnk", ".msi", ".msp", ".msix", ".msu",
    ".mjs", ".pkg", ".pif", ".potm", ".ppam", ".ps1", ".ps1xml", ".ps2", ".psd1", ".psm1",
    ".reg", ".run", ".scf", ".scpt", ".scr", ".sh", ".svg", ".url", ".vbe", ".vbs", ".webloc",
    ".website", ".workflow", ".ws", ".wsf", ".wsh", ".xhtml", ".xlam", ".xlsm", ".xltm", ".pptm",
    ".zsh"
  ]);
  if (unsafeExtensions.has(extension)) {
    throw new Error("Этот тип вложения нельзя запускать напрямую. Используйте «Сохранить копию», если доверяете файлу.");
  }
  const error = await shell.openPath(file.absolutePath);
  if (error) throw new Error(error);
  return true;
});

ipcMain.handle("archive:save-media-copy", async (_event, archiveId, relativePath, suggestedName) => {
  const file = await resolveArchiveFile(archiveId, relativePath);
  const safeName = String(suggestedName || file.cleanPath)
    .replace(/\\/g, "/")
    .split("/")
    .pop()
    .replace(/[\0<>:"|?*]/g, "_")
    .trim() || "attachment";
  const result = await dialog.showSaveDialog(mainWindow, {
    title: trMain("Сохранить копию вложения"),
    defaultPath: safeName,
    buttonLabel: trMain("Сохранить копию")
  });
  if (result.canceled || !result.filePath) return false;
  const destination = path.resolve(result.filePath);
  const realParent = await fs.realpath(path.dirname(destination));
  const canonicalDestination = path.join(realParent, path.basename(destination));
  if (isWithin(file.archive.root, canonicalDestination) || canonicalDestination === file.absolutePath) {
    throw new Error("Сохраните копию за пределами исходного экспорта, чтобы архив оставался неизменным.");
  }

  try {
    const destinationInfo = await fs.lstat(destination);
    if (destinationInfo.isSymbolicLink()) {
      throw new Error("Нельзя сохранять копию поверх символической ссылки.");
    }
    if (!destinationInfo.isFile()) {
      throw new Error("Выберите путь, который не является папкой.");
    }
    const realDestination = await fs.realpath(destination);
    if (isWithin(file.archive.root, realDestination)) {
      throw new Error("Сохраните копию за пределами исходного экспорта, чтобы архив оставался неизменным.");
    }
    throw new Error("Файл с таким именем уже существует. Выберите другое имя; существующие файлы не перезаписываются.");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  await fs.copyFile(file.absolutePath, destination, constants.COPYFILE_EXCL);
  return true;
});

async function resolveExportDestination(filePath) {
  const destination = path.resolve(filePath);
  const realParent = await fs.realpath(path.dirname(destination));
  const canonicalDestination = path.join(realParent, path.basename(destination));
  for (const archive of archives.values()) {
    if (isWithin(archive.root, canonicalDestination)) {
      throw new Error("Сохраните выгрузку за пределами исходного экспорта, чтобы архив оставался неизменным.");
    }
  }
  try {
    const destinationInfo = await fs.lstat(destination);
    if (destinationInfo.isSymbolicLink()) {
      throw new Error("Нельзя сохранять выгрузку поверх символической ссылки.");
    }
    if (!destinationInfo.isFile()) {
      throw new Error("Выберите путь, который не является папкой.");
    }
    const realDestination = await fs.realpath(destination);
    for (const archive of archives.values()) {
      if (isWithin(archive.root, realDestination)) {
        throw new Error("Сохраните выгрузку за пределами исходного экспорта, чтобы архив оставался неизменным.");
      }
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  return canonicalDestination;
}

ipcMain.handle("app:export-text", async (_event, payload) => {
  const content = typeof payload?.content === "string" ? payload.content : "";
  if (!content.trim()) throw new Error("В чате нет текста для выгрузки.");
  if (content.length > 32 * 1024 * 1024) {
    throw new Error("Текстовая выгрузка получилась слишком большой для сохранения.");
  }
  const safeName = safeExportName(payload?.suggestedName, "Переписка.txt");
  const result = await dialog.showSaveDialog(mainWindow, {
    title: trMain("Экспортировать чат в текст"),
    defaultPath: path.join(app.getPath("documents"), safeName),
    filters: [{ name: trMain("Текстовый файл"), extensions: ["txt"] }],
    buttonLabel: trMain("Экспортировать")
  });
  if (result.canceled || !result.filePath) return { saved: false };
  const destination = await resolveExportDestination(result.filePath);
  await fs.writeFile(destination, content, "utf8");
  return { saved: true, filePath: destination };
});

ipcMain.handle("app:export-html", async (_event, payload) => {
  const content = typeof payload?.content === "string" ? payload.content : "";
  if (!content.trim()) throw new Error("В чате нет текста для выгрузки.");
  if (content.length > 64 * 1024 * 1024) {
    throw new Error("HTML-выгрузка получилась слишком большой для сохранения.");
  }
  const safeName = safeExportName(payload?.suggestedName, "Переписка.html");
  const result = await dialog.showSaveDialog(mainWindow, {
    title: trMain("Экспортировать чат в HTML"),
    defaultPath: path.join(app.getPath("documents"), safeName),
    filters: [{ name: trMain("HTML-файл"), extensions: ["html"] }],
    buttonLabel: trMain("Экспортировать")
  });
  if (result.canceled || !result.filePath) return { saved: false };
  const destination = await resolveExportDestination(result.filePath);
  await fs.writeFile(destination, content, "utf8");
  return { saved: true, filePath: destination };
});

ipcMain.handle("app:export-pdf", async (_event, payload) => {
  const content = typeof payload?.content === "string" ? payload.content : "";
  if (!content.trim()) throw new Error("В чате нет текста для выгрузки.");
  if (content.length > 64 * 1024 * 1024) {
    throw new Error("PDF-выгрузка получилась слишком большой для сохранения.");
  }
  const safeName = safeExportName(payload?.suggestedName, "Переписка.pdf");
  const result = await dialog.showSaveDialog(mainWindow, {
    title: trMain("Экспортировать чат в PDF"),
    defaultPath: path.join(app.getPath("documents"), safeName),
    filters: [{ name: trMain("PDF-файл"), extensions: ["pdf"] }],
    buttonLabel: trMain("Экспортировать")
  });
  if (result.canceled || !result.filePath) return { saved: false };
  const destination = await resolveExportDestination(result.filePath);
  const temporaryPath = path.join(app.getPath("temp"), `archive-export-${crypto.randomUUID()}.html`);
  await fs.writeFile(temporaryPath, content, "utf8");
  const printWindow = new BrowserWindow({
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      javascript: false
    }
  });
  try {
    await printWindow.loadFile(temporaryPath);
    const pdf = await printWindow.webContents.printToPDF({ printBackground: true, pageSize: "A4" });
    await fs.writeFile(destination, pdf);
  } finally {
    printWindow.destroy();
    await fs.rm(temporaryPath, { force: true }).catch(() => {});
  }
  return { saved: true, filePath: destination };
});

ipcMain.handle("app:export-batch", async (_event, payloadOrDocuments, includeAttachmentsArg) => {
  const documents = Array.isArray(payloadOrDocuments)
    ? payloadOrDocuments
    : payloadOrDocuments?.documents;
  const includeAttachments = Boolean(includeAttachmentsArg ?? payloadOrDocuments?.includeAttachments);
  if (!Array.isArray(documents) || !documents.length) throw new Error("Нет чатов для выгрузки.");
  if (documents.length > 500) throw new Error("Слишком много чатов для одной выгрузки.");
  let totalLength = 0;
  let totalAttachments = 0;
  const normalized = documents.map((item) => {
    const content = typeof item?.content === "string" ? item.content : "";
    totalLength += content.length;
    const attachments = Array.isArray(item?.attachments)
      ? item.attachments.filter((attachment) => attachment && attachment.archiveId && attachment.path)
      : [];
    totalAttachments += attachments.length;
    return {
      content,
      suggestedName: String(item?.suggestedName || "Переписка.txt"),
      attachments
    };
  }).filter((item) => item.content.trim());
  if (!normalized.length) throw new Error("Нет текста для выгрузки.");
  if (totalLength > 128 * 1024 * 1024) throw new Error("Пакетная выгрузка получилась слишком большой.");
  if (totalAttachments > 20000) throw new Error("Слишком много вложений для одной выгрузки. Выберите чат отдельно.");

  const result = await dialog.showOpenDialog(mainWindow, {
    title: trMain("Выберите папку для выгрузки чатов"),
    properties: ["openDirectory", "createDirectory"],
    buttonLabel: trMain("Экспортировать сюда")
  });
  if (result.canceled || !result.filePaths[0]) return { saved: false };
  const directory = await fs.realpath(path.resolve(result.filePaths[0]));
  for (const archive of archives.values()) {
    if (isWithin(archive.root, directory)) {
      throw new Error("Выберите папку за пределами исходного экспорта, чтобы архив оставался неизменным.");
    }
  }
  await fs.mkdir(directory, { recursive: true });
  let files = 0;
  let copiedAttachments = 0;
  let folders = 0;

  async function uniqueDirectory(baseName) {
    let name = baseName;
    let counter = 2;
    while (true) {
      const target = path.join(directory, name);
      try {
        await fs.access(target);
      } catch {
        return target;
      }
      name = `${baseName} (${counter})`;
      counter += 1;
      if (counter > 999) throw new Error("Не удалось подобрать свободное имя папки для выгрузки.");
    }
  }

  for (const item of normalized) {
    let name = safeExportName(item.suggestedName, "Переписка.txt");
    if (!/\.txt$/i.test(name)) name = `${name}.txt`;
    const extension = path.extname(name);
    const stem = name.slice(0, -extension.length).replace(/[. ]+$/g, "") || "Переписка";

    if (includeAttachments) {
      const folderPath = await uniqueDirectory(stem);
      for (const archive of archives.values()) {
        if (isWithin(archive.root, folderPath)) {
          throw new Error("Выберите папку за пределами исходного экспорта, чтобы архив оставался неизменным.");
        }
      }
      await fs.mkdir(folderPath, { recursive: true });
      await fs.writeFile(path.join(folderPath, name), item.content, "utf8");
      files += 1;
      folders += 1;
      for (const attachment of item.attachments) {
        try {
          const file = await resolveArchiveFile(attachment.archiveId, attachment.path);
          const segments = file.cleanPath.split("/").map((segment) =>
            segment.replace(/[\u0000-\u001f<>:"|?*]/g, "_").replace(/[. ]+$/g, "") || "_");
          const destination = path.join(folderPath, "attachments", ...segments);
          await fs.mkdir(path.dirname(destination), { recursive: true });
          await fs.copyFile(file.absolutePath, destination, constants.COPYFILE_EXCL);
          copiedAttachments += 1;
        } catch (error) {
          if (error.code !== "EEXIST") {
            void logEvent("warn", `Не удалось выгрузить вложение ${attachment.path}: ${error.message}`);
          }
        }
      }
      continue;
    }

    let destination = path.join(directory, name);
    let counter = 2;
    while (true) {
      try {
        await fs.writeFile(destination, item.content, { encoding: "utf8", flag: "wx" });
        files += 1;
        break;
      } catch (error) {
        if (error.code !== "EEXIST") throw error;
        if (counter > 999) throw new Error("Не удалось подобрать свободное имя файла для выгрузки.");
        destination = path.join(directory, `${stem} (${counter})${extension}`);
        counter += 1;
      }
    }
  }
  void logEvent("info", `Пакетная выгрузка: ${files} чатов, ${copiedAttachments} вложений в ${directory}`);
  return { saved: true, directory, files, attachments: copiedAttachments, folders };
});

app.whenReady().then(async () => {
  void logEvent("info", `Запуск ${app.getVersion()} (${process.platform}/${process.arch}, Electron ${process.versions.electron})`);
  await loadRecents();
  await loadSettings();
  protocol.handle("archive", handleArchiveRequest);
  protocol.handle("archive-thumb", handleArchiveThumbRequest);
  buildApplicationMenu();
  const allowedProtocols = new Set(["file:", "archive:", "archive-thumb:", "data:", "blob:"]);
  session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
    let protocolName = "";
    try {
      protocolName = new URL(details.url).protocol;
    } catch {
      callback({ cancel: true });
      return;
    }
    callback({ cancel: !allowedProtocols.has(protocolName) });
  });
  createWindow();
  setupDevReload();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("child-process-gone", (_event, details) => {
  void logEvent("error", `Дочерний процесс завершился: ${details.type}, ${details.reason}, код ${details.exitCode}`);
});

process.on("unhandledRejection", (reason) => {
  void logEvent("error", `Необработанный Promise: ${reason?.stack || reason}`);
});

process.on("uncaughtException", (error) => {
  void logEvent("fatal", `Необработанное исключение: ${error?.stack || error}`);
  console.error(error);
});
