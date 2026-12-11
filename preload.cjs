"use strict";

const { contextBridge, ipcRenderer, webUtils } = require("electron");

contextBridge.exposeInMainWorld("telegramArchive", Object.freeze({
  chooseFolder: () => ipcRenderer.invoke("archive:choose-folder"),
  openRecent: (recentId) => ipcRenderer.invoke("archive:open-recent", recentId),
  openDroppedFolder: (file) => {
    try {
      const path = webUtils.getPathForFile(file);
      return path ? ipcRenderer.invoke("archive:open-dropped-folder", path) : Promise.resolve(null);
    } catch {
      return Promise.resolve(null);
    }
  },
  getRecentFolders: () => ipcRenderer.invoke("archive:get-recents"),
  clearRecentFolders: () => ipcRenderer.invoke("archive:clear-recents"),
  resetOpenArchives: () => ipcRenderer.invoke("archive:reset-open"),
  confirmAction: (options) => ipcRenderer.invoke("app:confirm", options),
  getAppInfo: () => ipcRenderer.invoke("app:get-info"),
  clearParseCache: () => ipcRenderer.invoke("app:clear-cache"),
  getSettings: () => ipcRenderer.invoke("app:get-settings"),
  setAutoOpenLast: (value) => ipcRenderer.invoke("app:set-auto-open", Boolean(value)),
  setLanguage: (language) => ipcRenderer.invoke("app:set-language", language === "en" ? "en" : "ru"),
  openLog: () => ipcRenderer.invoke("app:open-log"),
  log: (level, message) => ipcRenderer.send("app:log", String(level || "info"), String(message || "")),
  uninstallApp: () => ipcRenderer.invoke("app:uninstall"),
  mediaUrl: (archiveId, relativePath) => {
    if (typeof archiveId !== "string" || !/^[a-f0-9-]{36}$/i.test(archiveId)) return "";
    const segments = String(relativePath || "").replace(/\\/g, "/").split("/");
    if (!segments.length || segments.some((segment) => !segment || segment === "." || segment === "..")) return "";
    return `archive://${archiveId}/${segments.map((segment) => encodeURIComponent(segment)).join("/")}`;
  },
  thumbUrl: (archiveId, relativePath) => {
    if (typeof archiveId !== "string" || !/^[a-f0-9-]{36}$/i.test(archiveId)) return "";
    const segments = String(relativePath || "").replace(/\\/g, "/").split("/");
    if (!segments.length || segments.some((segment) => !segment || segment === "." || segment === "..")) return "";
    return `archive-thumb://${archiveId}/${segments.map((segment) => encodeURIComponent(segment)).join("/")}`;
  },
  openMedia: (archiveId, relativePath) => ipcRenderer.invoke("archive:open-media", archiveId, relativePath),
  saveMediaCopy: (archiveId, relativePath, suggestedName) =>
    ipcRenderer.invoke("archive:save-media-copy", archiveId, relativePath, suggestedName),
  exportText: (payload) => ipcRenderer.invoke("app:export-text", {
    suggestedName: String(payload?.suggestedName || ""),
    content: String(payload?.content || "")
  }),
  exportHtml: (payload) => ipcRenderer.invoke("app:export-html", {
    suggestedName: String(payload?.suggestedName || ""),
    content: String(payload?.content || "")
  }),
  exportPdf: (payload) => ipcRenderer.invoke("app:export-pdf", {
    suggestedName: String(payload?.suggestedName || ""),
    content: String(payload?.content || "")
  }),
  exportBatch: (documents, includeAttachments = false) => ipcRenderer.invoke("app:export-batch", {
    includeAttachments: Boolean(includeAttachments),
    documents: Array.isArray(documents)
      ? documents.map((item) => ({
        suggestedName: String(item?.suggestedName || ""),
        content: String(item?.content || ""),
        attachments: Array.isArray(item?.attachments)
          ? item.attachments.map((attachment) => ({
            archiveId: String(attachment?.archiveId || ""),
            path: String(attachment?.path || ""),
            name: String(attachment?.name || "")
          }))
          : []
      }))
      : []
  }),
  onOpenFolderRequest: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("app:open-folder", listener);
    return () => ipcRenderer.removeListener("app:open-folder", listener);
  },
  onOpenRecent: (callback) => {
    const listener = (_event, result) => callback(result);
    ipcRenderer.on("archive:opened-recent", listener);
    return () => ipcRenderer.removeListener("archive:opened-recent", listener);
  },
  onRecentStart: (callback) => {
    const listener = (_event, name) => callback(name);
    ipcRenderer.on("archive:opening-recent", listener);
    return () => ipcRenderer.removeListener("archive:opening-recent", listener);
  },
  onRecentsCleared: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("archive:recents-cleared", listener);
    return () => ipcRenderer.removeListener("archive:recents-cleared", listener);
  },
  onOpenError: (callback) => {
    const listener = (_event, message) => callback(message);
    ipcRenderer.on("archive:open-error", listener);
    return () => ipcRenderer.removeListener("archive:open-error", listener);
  },
  onProgress: (callback) => {
    const listener = (_event, progress) => callback(progress);
    ipcRenderer.on("archive:progress", listener);
    return () => ipcRenderer.removeListener("archive:progress", listener);
  },
  onClearArchiveRequest: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("app:clear-archive", listener);
    return () => ipcRenderer.removeListener("app:clear-archive", listener);
  },
  onThemeToggleRequest: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("app:toggle-theme", listener);
    return () => ipcRenderer.removeListener("app:toggle-theme", listener);
  },
  onExportChatRequest: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("app:export-chat", listener);
    return () => ipcRenderer.removeListener("app:export-chat", listener);
  },
  onExportChatHtmlRequest: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("app:export-chat-html", listener);
    return () => ipcRenderer.removeListener("app:export-chat-html", listener);
  },
  onExportChatPdfRequest: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("app:export-chat-pdf", listener);
    return () => ipcRenderer.removeListener("app:export-chat-pdf", listener);
  },
  onExportAllChatsRequest: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("app:export-all-chats", listener);
    return () => ipcRenderer.removeListener("app:export-all-chats", listener);
  },
  onExportAllChatsWithAttachmentsRequest: (callback) => {
    const listener = () => callback();
    ipcRenderer.on("app:export-all-chats-with-attachments", listener);
    return () => ipcRenderer.removeListener("app:export-all-chats-with-attachments", listener);
  },
  onSettingsChanged: (callback) => {
    const listener = (_event, settings) => callback(settings);
    ipcRenderer.on("app:settings-changed", listener);
    return () => ipcRenderer.removeListener("app:settings-changed", listener);
  },
  onLanguageChanged: (callback) => {
    const listener = (_event, language) => callback(language);
    ipcRenderer.on("app:language-changed", listener);
    return () => ipcRenderer.removeListener("app:language-changed", listener);
  }
}));
