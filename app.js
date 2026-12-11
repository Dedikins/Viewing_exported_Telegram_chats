"use strict";

const icons = {
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.3 4.3"/></svg>',
  file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5a1.5 1.5 0 0 1 1-1.5Z"/><path d="M14 3.5V8h4M9 13h6M9 16.5h6"/></svg>',
  image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.7"/><path d="m20.5 15-5-5L6 19.5"/></svg>',
  audio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4m4-8v12m4-15v18m4-14v10m4-8v6"/></svg>',
  video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/></svg>',
  folder: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h4l2 2h6a2.5 2.5 0 0 1 2.5 2.5v8A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M3.8 10h16.4"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg>',
  arrowDown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.5 14 9.5"/><path d="M8.2 15.3 6.8 16.7a4 4 0 0 1-5.7-5.7l4-4a4 4 0 0 1 5.7 0"/><path d="m15.8 8.7 1.4-1.4a4 4 0 0 1 5.7 5.7l-4 4a4 4 0 0 1-5.7 0"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.2 5.4v13.2L19.2 12z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.2h3.2v13.6H7.5zM13.3 5.2h3.2v13.6h-3.2z"/></svg>',
  volume: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.4L12 6v12l-4.6-3.5H4z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.6a7.6 7.6 0 0 1 0 10.8"/></svg>',
  mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.4L12 6v12l-4.6-3.5H4z"/><path d="m15.8 9.4 5 5.2M20.8 9.4l-5 5.2"/></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.8 2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.6-5 2.6 1-5.6-4.1-4 5.6-.8z"/></svg>',
  pip: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="10.5" width="7" height="6" rx="1"/></svg>',
  settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/></svg>'
};

const palette = ["#6e9ec1", "#8d9bc9", "#63a995", "#d18c77", "#aa8ebd", "#689eb5", "#c48d55", "#5faaa8"];
const initialState = {
  chats: [],
  activeChatKey: null,
  archiveName: "",
  archiveId: null,
  fileByPath: new Map(),
  fileByName: new Map(),
  objectUrls: new Map(),
  mediaIndexEntries: [],
  windowStart: 0,
  windowEnd: 0,
  searchOpen: false,
  searchQuery: "",
  searchMatches: [],
  searchResultIndex: -1,
  jumpMessageId: "",
  jumpMessageIndex: -1,
  mediaFilter: "all",
  mediaVisible: [],
  mediaRows: [],
  mediaRowsSource: null,
  mediaRowOffsets: [],
  mediaColumns: 1,
  viewerIndex: -1,
  viewerItems: [],
  viewerZoom: 1,
  viewerPanX: 0,
  viewerPanY: 0,
  threadAvgHeight: 92,
  unreadStartIndex: -1,
  recents: []
};

const state = { ...initialState };

const POSITION_STORE_KEY = "telegram-archive-positions";
const POSITION_STORE_LIMIT = 500;

function readPositionStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(POSITION_STORE_KEY) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (!key) continue;
      const index = Number(value?.index ?? value);
      if (!Number.isInteger(index) || index < 0) continue;
      const readIndex = Number(value?.readIndex);
      result[key] = {
        index,
        readIndex: Number.isInteger(readIndex) && readIndex >= 0 ? readIndex : -1,
        updated: Number(value?.updated) || 0
      };
    }
    return result;
  } catch {
    return {};
  }
}

let positionStore = readPositionStore();
let positionStoreTimer = 0;

function positionKeyForChat(chat) {
  if (!chat) return "";
  const suffix = String(chat.key || "").split(":").slice(1).join(":") || chat.name || "";
  const root = chat.archiveRoot || chat.archiveName || "";
  return suffix ? `${root}::${suffix}` : "";
}

function persistPositionStore() {
  try {
    localStorage.setItem(POSITION_STORE_KEY, JSON.stringify(positionStore));
  } catch {
    // Reading positions are a convenience; storage may be unavailable.
  }
}

function restoreStoredPosition(chat) {
  const key = positionKeyForChat(chat);
  const stored = key ? positionStore[key] : null;
  if (!stored || !Array.isArray(chat.messages) || chat.messages.length < 2) return;
  chat.lastIndex = Math.min(stored.index, chat.messages.length - 1);
  chat.previousReadIndex = Number.isInteger(stored.readIndex) && stored.readIndex >= 0
    ? Math.min(stored.readIndex, chat.messages.length - 1)
    : -1;
}

function saveStoredPosition(chat, index, readIndex = -1) {
  const key = positionKeyForChat(chat);
  if (!key || !Number.isInteger(index) || index < 0) return;
  positionStore[key] = {
    index,
    readIndex: Number.isInteger(readIndex) && readIndex >= 0 ? readIndex : -1,
    updated: Date.now()
  };
  const keys = Object.keys(positionStore);
  if (keys.length > POSITION_STORE_LIMIT) {
    keys.sort((a, b) => (positionStore[a].updated || 0) - (positionStore[b].updated || 0));
    for (const stale of keys.slice(0, keys.length - POSITION_STORE_LIMIT)) delete positionStore[stale];
  }
  persistPositionStore();
}

function schedulePositionSave() {
  window.clearTimeout(positionStoreTimer);
  positionStoreTimer = window.setTimeout(() => {
    positionStoreTimer = 0;
    rememberChatPosition();
  }, 650);
}

const BOOKMARK_STORE_KEY = "telegram-archive-bookmarks";

function readBookmarkStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(BOOKMARK_STORE_KEY) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (!key || !Array.isArray(value)) continue;
      const ids = [...new Set(value.filter((item) => typeof item === "string" && item))];
      if (ids.length) result[key] = ids;
    }
    return result;
  } catch {
    return {};
  }
}

let bookmarkStore = readBookmarkStore();

function persistBookmarkStore() {
  try {
    localStorage.setItem(BOOKMARK_STORE_KEY, JSON.stringify(bookmarkStore));
  } catch {
    // Bookmarks are a convenience; storage may be unavailable.
  }
}

function bookmarkId(message, index) {
  return message.id || `#${index}`;
}

function applyStoredBookmarks(chat) {
  const key = positionKeyForChat(chat);
  const ids = new Set(key ? bookmarkStore[key] || [] : []);
  let count = 0;
  chat.messages.forEach((message, index) => {
    message.bookmarked = ids.has(bookmarkId(message, index));
    if (message.bookmarked) count += 1;
  });
  chat.bookmarkCount = count;
}

function toggleBookmark(chat, message, index) {
  const key = positionKeyForChat(chat);
  if (!key) return false;
  const id = bookmarkId(message, index);
  const ids = new Set(bookmarkStore[key] || []);
  const next = !ids.has(id);
  if (next) ids.add(id);
  else ids.delete(id);
  if (ids.size) bookmarkStore[key] = [...ids];
  else delete bookmarkStore[key];
  message.bookmarked = next;
  chat.bookmarkCount = chat.messages.reduce((sum, item) => sum + (item.bookmarked ? 1 : 0), 0);
  persistBookmarkStore();
  return next;
}

const VOLUME_STORE_KEY = "telegram-archive-volumes";
const LEGACY_VOLUME_STORE_KEY = "telegram-archive-volume";
const VOLUME_CATEGORIES = ["inline", "video", "audio"];

function defaultVolumePreferences() {
  return {
    inline: { value: 1, muted: false },
    video: { value: 1, muted: false },
    audio: { value: 1, muted: false }
  };
}

function normalizeVolumePreference(value, fallback = 1) {
  const rawValue = Number(value?.value ?? value);
  return {
    value: Number.isFinite(rawValue) ? Math.min(1, Math.max(0, rawValue)) : fallback,
    muted: Boolean(value?.muted)
  };
}

function readVolumePreferences() {
  const defaults = defaultVolumePreferences();
  try {
    let parsed = JSON.parse(localStorage.getItem(VOLUME_STORE_KEY) || "null");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_VOLUME_STORE_KEY) || "null");
      if (legacy && typeof legacy === "object") {
        const preference = normalizeVolumePreference(legacy);
        for (const category of VOLUME_CATEGORIES) defaults[category] = { ...preference };
        localStorage.setItem(VOLUME_STORE_KEY, JSON.stringify(defaults));
      }
      return defaults;
    }
    for (const category of VOLUME_CATEGORIES) {
      if (parsed[category]) defaults[category] = normalizeVolumePreference(parsed[category]);
    }
    return defaults;
  } catch {
    return defaults;
  }
}

let volumePreferences = readVolumePreferences();

function persistVolumePreferences() {
  try {
    localStorage.setItem(VOLUME_STORE_KEY, JSON.stringify(volumePreferences));
  } catch {
    // Volume preferences are optional when storage is unavailable.
  }
}

function volumeCategoryForMedia(media) {
  if (media?.voice || media?.round) return "inline";
  if (isVideoAttachment(media)) return "video";
  if (isAudioAttachment(media)) return "audio";
  return "inline";
}

function applyStoredVolume(element, category = "inline") {
  if (!element) return element;
  const resolvedCategory = VOLUME_CATEGORIES.includes(category) ? category : "inline";
  const preference = volumePreferences[resolvedCategory] || volumePreferences.inline;
  element.dataset.volumeCategory = resolvedCategory;
  element.volume = preference.value;
  element.muted = preference.muted || preference.value === 0;
  element.addEventListener("volumechange", () => {
    if (element._volumeApplying) return;
    const value = Math.min(1, Math.max(0, Number(element.volume) || 0));
    const muted = Boolean(element.muted || value === 0);
    const current = volumePreferences[resolvedCategory];
    if (Math.abs(value - current.value) < 0.001 && muted === current.muted) return;
    volumePreferences[resolvedCategory] = { value, muted };
    persistVolumePreferences();
    for (const other of document.querySelectorAll(`[data-volume-category="${resolvedCategory}"]`)) {
      if (other === element) continue;
      other._volumeApplying = true;
      other.volume = value;
      other.muted = muted;
      other._volumeApplying = false;
    }
  });
  return element;
}

const elements = {
  appShell: document.getElementById("appShell"),
  menuButton: document.getElementById("menuButton"),
  menuPopover: document.getElementById("menuPopover"),
  menuOpenFolder: document.getElementById("menuOpenFolder"),
  menuOpenFiles: document.getElementById("menuOpenFiles"),
  menuExportChat: document.getElementById("menuExportChat"),
  menuExportHtml: document.getElementById("menuExportHtml"),
  menuExportPdf: document.getElementById("menuExportPdf"),
  menuExportAll: document.getElementById("menuExportAll"),
  menuExportAllFiles: document.getElementById("menuExportAllFiles"),
  recentMenu: document.getElementById("recentMenu"),
  recentList: document.getElementById("recentList"),
  recentSeparator: document.getElementById("recentSeparator"),
  themeToggle: document.getElementById("themeToggle"),
  menuClearCache: document.getElementById("menuClearCache"),
  autoOpenToggle: document.getElementById("autoOpenToggle"),
  autoOpenState: document.getElementById("autoOpenState"),
  languageToggle: document.getElementById("languageToggle"),
  languageState: document.getElementById("languageState"),
  menuClear: document.getElementById("menuClear"),
  menuUninstall: document.getElementById("menuUninstall"),
  folderInput: document.getElementById("folderInput"),
  htmlInput: document.getElementById("htmlInput"),
  welcomeOpenFolder: document.getElementById("welcomeOpenFolder"),
  welcomeOpenFiles: document.getElementById("welcomeOpenFiles"),
  sidebarOpenFolder: document.getElementById("sidebarOpenFolder"),
  changeFolderButton: document.getElementById("changeFolderButton"),
  chatSearch: document.getElementById("chatSearch"),
  chatList: document.getElementById("chatList"),
  sidebarEmpty: document.getElementById("sidebarEmpty"),
  archiveSummary: document.getElementById("archiveSummary"),
  archiveName: document.getElementById("archiveName"),
  archiveCount: document.getElementById("archiveCount"),
  conversationHeader: document.getElementById("conversationHeader"),
  headerAvatar: document.getElementById("headerAvatar"),
  headerProfileButton: document.getElementById("headerProfileButton"),
  headerChatName: document.getElementById("headerChatName"),
  headerChatStatus: document.getElementById("headerChatStatus"),
  searchToggle: document.getElementById("searchToggle"),
  mediaToggle: null,
  chatInfoToggle: null,
  closeMedia: document.getElementById("closeMedia"),
  chatInfoPopover: document.getElementById("chatInfoPopover"),
  backToChats: document.getElementById("backToChats"),
  globalSearchBar: document.getElementById("globalSearchBar"),
  messageSearchInput: document.getElementById("messageSearchInput"),
  searchScope: document.getElementById("searchScope"),
  searchCount: document.getElementById("searchCount"),
  searchPrevious: document.getElementById("searchPrevious"),
  searchNext: document.getElementById("searchNext"),
  searchResultsToggle: document.getElementById("searchResultsToggle"),
  closeSearch: document.getElementById("closeSearch"),
  welcomeScreen: document.getElementById("welcomeScreen"),
  welcomeRecents: document.getElementById("welcomeRecents"),
  welcomeRecentList: document.getElementById("welcomeRecentList"),
  threadView: document.getElementById("threadView"),
  messageScroller: document.getElementById("messageScroller"),
  messageStack: document.getElementById("messageStack"),
  scrollToBottom: document.getElementById("scrollToBottom"),
  searchPanel: document.getElementById("searchPanel"),
  searchHeading: document.getElementById("searchHeading"),
  searchTotal: document.getElementById("searchTotal"),
  searchResults: document.getElementById("searchResults"),
  searchSender: document.getElementById("searchSender"),
  searchDateFrom: document.getElementById("searchDateFrom"),
  searchDateTo: document.getElementById("searchDateTo"),
  searchAttachmentType: document.getElementById("searchAttachmentType"),
  searchMediaOnly: document.getElementById("searchMediaOnly"),
  searchBookmarks: document.getElementById("searchBookmarks"),
  searchSort: document.getElementById("searchSort"),
  mediaView: document.getElementById("mediaView"),
  mediaHeading: document.getElementById("mediaHeading"),
  mediaCount: document.getElementById("mediaCount"),
  mediaSearchInput: document.getElementById("mediaSearchInput"),
  mediaSender: document.getElementById("mediaSender"),
  mediaDateFrom: document.getElementById("mediaDateFrom"),
  mediaDateTo: document.getElementById("mediaDateTo"),
  mediaAllChatsLabel: document.getElementById("mediaAllChatsLabel"),
  mediaAllChats: document.getElementById("mediaAllChats"),
  mediaTabs: document.getElementById("mediaTabs"),
  mediaResults: document.getElementById("mediaResults"),
  mediaVirtualContent: document.getElementById("mediaVirtualContent"),
  viewerOverlay: document.getElementById("viewerOverlay"),
  viewerClose: document.getElementById("viewerClose"),
  viewerPrevious: document.getElementById("viewerPrevious"),
  viewerNext: document.getElementById("viewerNext"),
  viewerStage: document.getElementById("viewerStage"),
  viewerTitle: document.getElementById("viewerTitle"),
  viewerDetails: document.getElementById("viewerDetails"),
  viewerCaption: document.getElementById("viewerCaption"),
  viewerZoomOut: document.getElementById("viewerZoomOut"),
  viewerZoomIn: document.getElementById("viewerZoomIn"),
  viewerOpenFile: document.getElementById("viewerOpenFile"),
  viewerSaveCopy: document.getElementById("viewerSaveCopy"),
  viewerJump: document.getElementById("viewerJump"),
  miniPlayer: document.getElementById("miniPlayer"),
  miniPrevious: document.getElementById("miniPrevious"),
  miniPlay: document.getElementById("miniPlay"),
  miniNext: document.getElementById("miniNext"),
  miniTitle: document.getElementById("miniTitle"),
  miniTime: document.getElementById("miniTime"),
  miniMute: document.getElementById("miniMute"),
  miniVolumePopover: document.getElementById("miniVolumePopover"),
  miniVolumeRange: document.getElementById("miniVolumeRange"),
  miniVolumeValue: document.getElementById("miniVolumeValue"),
  miniSpeed: document.getElementById("miniSpeed"),
  miniClose: document.getElementById("miniClose"),
  datePickerPopover: document.getElementById("datePickerPopover"),
  datePickerPrevious: document.getElementById("datePickerPrevious"),
  datePickerNext: document.getElementById("datePickerNext"),
  datePickerMonth: document.getElementById("datePickerMonth"),
  datePickerGrid: document.getElementById("datePickerGrid"),
  datePickerClear: document.getElementById("datePickerClear"),
  datePickerToday: document.getElementById("datePickerToday"),
  loadingScreen: document.getElementById("loadingScreen"),
  loadingTitle: document.getElementById("loadingTitle"),
  loadingDetail: document.getElementById("loadingDetail"),
  toast: document.getElementById("toast")
};

let toastTimer = 0;
let searchTimer = 0;
let chatSearchTimer = 0;
let mediaSearchTimer = 0;
let mediaRenderFrame = 0;
let mediaRenderTimer = 0;
let draggingViewer = false;
let viewerPointer = null;
let viewerLastFocus = null;
let viewerChromeTimer = 0;
let datePickerTarget = null;
let datePickerMonth = new Date();
let datePickerReturnFocus = null;
let datePickerMode = "field";
let datePickerAnchor = null;
let datePickerJumpIso = "";

function makeIcon(name, className = "") {
  const span = document.createElement("span");
  span.className = `generated-icon ${className}`.trim();
  span.setAttribute("aria-hidden", "true");
  span.innerHTML = icons[name] || icons.file;
  return span;
}

function hashNumber(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function avatarColor(value) {
  return palette[hashNumber(value || "chat") % palette.length];
}

function initials(value) {
  const parts = String(value || "Чат").trim().split(/[\s_-]+/).filter(Boolean);
  return (parts.slice(0, 2).map((part) => Array.from(part)[0] || "").join("") || "Ч").toLocaleUpperCase("ru-RU");
}

function makeAvatar(name, className = "", avatarPath = "") {
  const avatar = document.createElement("div");
  avatar.className = `avatar ${className}`.trim();
  avatar.style.setProperty("--avatar-color", avatarColor(name));
  avatar.setAttribute("aria-hidden", "true");
  const source = avatarPath ? getMediaSource({ path: avatarPath, exists: true }) : "";
  if (source) {
    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    image.src = source;
    image.addEventListener("error", () => {
      image.remove();
      avatar.textContent = initials(name);
    }, { once: true });
    avatar.append(image);
  } else {
    avatar.textContent = initials(name);
  }
  return avatar;
}

function normalizeText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function pluralize(number, one, few, many) {
  const mod100 = number % 100;
  const mod10 = number % 10;
  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

function formatCount(number, one, few, many) {
  if (typeof formatCountI18n === "function") return formatCountI18n(number, one, few, many);
  return `${Number(number).toLocaleString("ru-RU")} ${pluralize(number, one, few, many)}`;
}

function formatTime(date) {
  if (!date) return "";
  return new Intl.DateTimeFormat(uiLocale(), { hour: "2-digit", minute: "2-digit" }).format(date);
}

function formatDay(date) {
  if (!date) return "";
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const diff = Math.round((today - target) / 86400000);
  if (diff === 0) return t("Сегодня");
  if (diff === 1) return t("Вчера");
  return new Intl.DateTimeFormat(uiLocale(), { day: "numeric", month: "long", year: "numeric" }).format(date);
}

function formatSidebarDate(date) {
  if (!date) return "";
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const days = Math.round((today - target) / 86400000);
  if (days === 0) return formatTime(date);
  if (days > 0 && days < 7) return new Intl.DateTimeFormat(uiLocale(), { weekday: "short" }).format(date);
  return new Intl.DateTimeFormat(uiLocale(), { day: "2-digit", month: "2-digit", year: "2-digit" }).format(date);
}

function formatSearchDate(message) {
  if (message.date) {
    return new Intl.DateTimeFormat(uiLocale(), {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(message.date);
  }
  return message.timeLabel || "";
}

function dateToIso(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function getDateFieldIso(input) {
  if (!input) return "";
  const stored = input.dataset.isoDate || "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(stored)) return stored;
  return /^\d{4}-\d{2}-\d{2}$/.test(input.value) ? input.value : "";
}

function formatDateFieldValue(iso) {
  const [year, month, day] = String(iso || "").split("-").map(Number);
  if (!year || !month || !day) return "";
  return new Intl.DateTimeFormat(uiLocale(), {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date(year, month - 1, day));
}

function dateFieldTimestamp(input, endOfDay = false) {
  const iso = getDateFieldIso(input);
  if (!iso) return null;
  const [year, month, day] = iso.split("-").map(Number);
  const date = endOfDay
    ? new Date(year, month - 1, day, 23, 59, 59, 999)
    : new Date(year, month - 1, day, 0, 0, 0, 0);
  return Number.isNaN(date.getTime()) ? null : date.getTime();
}

function renderDatePicker() {
  const year = datePickerMonth.getFullYear();
  const month = datePickerMonth.getMonth();
  elements.datePickerMonth.textContent = new Intl.DateTimeFormat(uiLocale(), {
    month: "long",
    year: "numeric"
  }).format(datePickerMonth);
  elements.datePickerGrid.replaceChildren();

  const firstDay = new Date(year, month, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - mondayOffset);
  const selectedIso = datePickerMode === "jump" ? datePickerJumpIso : getDateFieldIso(datePickerTarget);
  const todayIso = dateToIso(new Date());

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
    const iso = dateToIso(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "date-day";
    button.textContent = String(date.getDate());
    button.dataset.date = iso;
    button.setAttribute("aria-label", new Intl.DateTimeFormat(uiLocale(), {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date));
    if (date.getMonth() !== month) button.classList.add("is-outside-month");
    if (iso === todayIso) button.classList.add("is-today");
    if (iso === selectedIso) button.classList.add("is-selected");
    button.addEventListener("click", () => selectDateFromPicker(iso));
    elements.datePickerGrid.append(button);
  }
}

function positionDatePicker() {
  if (elements.datePickerPopover.hidden) return;
  const anchor = datePickerAnchor || (datePickerTarget ? (datePickerTarget.closest(".date-input-wrap") || datePickerTarget) : null);
  if (!anchor) return;
  const rect = anchor.getBoundingClientRect();
  const popup = elements.datePickerPopover;
  const width = popup.offsetWidth || 292;
  const height = popup.offsetHeight || 360;
  const margin = 8;
  const below = rect.bottom + margin;
  const above = rect.top - height - margin;
  let left = Math.max(margin, Math.min(window.innerWidth - width - margin, rect.left));
  let top;

  if (below >= margin && below + height <= window.innerHeight - margin) {
    top = below;
  } else if (above >= margin) {
    top = above;
  } else {
    const leftSide = rect.left - width - 10;
    const rightSide = rect.right + 10;
    const clampedTop = Math.max(margin, Math.min(window.innerHeight - height - margin, rect.top));
    if (leftSide >= margin) {
      left = leftSide;
      top = clampedTop;
    } else if (rightSide + width <= window.innerWidth - margin) {
      left = rightSide;
      top = clampedTop;
    } else {
      top = Math.max(margin, Math.min(window.innerHeight - height - margin, rect.top));
    }
  }

  popup.style.left = `${left}px`;
  popup.style.top = `${top}px`;
}

function openDatePicker(input) {
  if (!input) return;
  datePickerMode = "field";
  datePickerTarget = input;
  datePickerAnchor = input.closest(".date-input-wrap") || input;
  datePickerReturnFocus = input;
  datePickerJumpIso = "";
  elements.datePickerClear.hidden = false;
  elements.datePickerPopover.setAttribute("aria-label", "Выбрать дату");
  const iso = getDateFieldIso(input);
  const [year, month, day] = iso ? iso.split("-").map(Number) : [];
  const baseDate = iso ? new Date(year, month - 1, day) : new Date();
  datePickerMonth = new Date(baseDate.getFullYear(), baseDate.getMonth(), 1);
  renderDatePicker();
  elements.datePickerPopover.hidden = false;
  input.setAttribute("aria-expanded", "true");
  requestAnimationFrame(() => {
    positionDatePicker();
    const selected = iso && elements.datePickerGrid.querySelector(`[data-date="${iso}"]`);
    (selected || elements.datePickerGrid.querySelector(".is-today") || elements.datePickerGrid.firstElementChild)?.focus();
  });
}

function openDateJump(anchor, iso) {
  if (!anchor) return;
  datePickerMode = "jump";
  datePickerTarget = null;
  datePickerAnchor = anchor;
  datePickerReturnFocus = anchor;
  datePickerJumpIso = iso || dateToIso(new Date());
  elements.datePickerClear.hidden = true;
  elements.datePickerPopover.setAttribute("aria-label", "Перейти к дате");
  const [year, month] = datePickerJumpIso.split("-").map(Number);
  datePickerMonth = new Date(year || new Date().getFullYear(), (month || new Date().getMonth() + 1) - 1, 1);
  renderDatePicker();
  elements.datePickerPopover.hidden = false;
  requestAnimationFrame(() => {
    positionDatePicker();
    (elements.datePickerGrid.querySelector(".date-day.is-selected")
      || elements.datePickerGrid.querySelector(".is-today")
      || elements.datePickerGrid.firstElementChild)?.focus();
  });
}

function closeDatePicker(restoreFocus = false) {
  if (elements.datePickerPopover.hidden) return;
  elements.datePickerPopover.hidden = true;
  datePickerTarget?.setAttribute("aria-expanded", "false");
  datePickerTarget = null;
  datePickerAnchor = null;
  if (restoreFocus && datePickerReturnFocus?.isConnected) datePickerReturnFocus.focus();
  datePickerReturnFocus = null;
}

function selectDateFromPicker(iso) {
  if (datePickerMode === "jump") {
    closeDatePicker();
    jumpToDate(iso);
    return;
  }
  if (!datePickerTarget) return;
  datePickerTarget.dataset.isoDate = iso;
  datePickerTarget.value = formatDateFieldValue(iso);
  const target = datePickerTarget;
  closeDatePicker(true);
  target.dispatchEvent(new Event("change", { bubbles: true }));
}

function clearDateFromPicker() {
  if (datePickerMode === "jump") {
    closeDatePicker(true);
    return;
  }
  if (!datePickerTarget) return;
  const target = datePickerTarget;
  delete target.dataset.isoDate;
  target.value = "";
  closeDatePicker(true);
  target.dispatchEvent(new Event("change", { bubbles: true }));
}

function jumpToDate(iso) {
  const chat = getActiveChat();
  if (!chat || !chat.messages.length) return;
  const [year, month, day] = String(iso || "").split("-").map(Number);
  if (!year || !month || !day) return;
  const start = new Date(year, month - 1, day, 0, 0, 0, 0).getTime();
  const end = new Date(year, month - 1, day, 23, 59, 59, 999).getTime();
  let targetIndex = chat.messages.findIndex((message) =>
    message.date && message.date.getTime() >= start && message.date.getTime() <= end);
  if (targetIndex < 0) {
    targetIndex = chat.messages.findIndex((message) =>
      message.date && message.date.getTime() >= start);
  }
  if (targetIndex < 0) targetIndex = chat.messages.length - 1;
  const message = chat.messages[targetIndex];
  if (!message) return;
  closeViewer();
  selectChat(chat.key, message.id, targetIndex);
  showToast(`Переход к дате: ${formatDay(new Date(year, month - 1, day))}`);
}

function moveDatePickerMonth(offset) {
  datePickerMonth = new Date(datePickerMonth.getFullYear(), datePickerMonth.getMonth() + offset, 1);
  renderDatePicker();
}

function normalizePath(path) {
  const decoded = String(path || "").replace(/\\/g, "/");
  const parts = [];
  for (const part of decoded.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") {
      parts.pop();
      continue;
    }
    parts.push(part);
  }
  return parts.join("/");
}

function fileMapKey(path) {
  const normalized = normalizePath(path);
  return /Win|Mac/i.test(navigator.platform || "")
    ? normalized.toLocaleLowerCase("en-US")
    : normalized;
}

function getBaseName(path) {
  const clean = normalizePath(path);
  return clean.slice(clean.lastIndexOf("/") + 1);
}

function findLocalFile(path, fileByPath, fileByName) {
  if (!path) return null;
  const normalized = fileMapKey(path);
  const exact = fileByPath.get(normalized);
  if (exact) return exact;
  const basename = fileMapKey(getBaseName(path));
  const matches = fileByName.get(basename) || [];
  return matches.length === 1 ? matches[0] : null;
}

function humanFileSize(size) {
  if (!Number.isFinite(size) || size <= 0) return "";
  if (size < 1024) return `${size} Б`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(0)} КБ`;
  if (size < 1024 * 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} МБ`;
  return `${(size / (1024 * 1024 * 1024)).toFixed(1)} ГБ`;
}

function makeEmptySearch(iconName, title, detail) {
  const wrapper = document.createElement("div");
  wrapper.className = "search-empty";
  const icon = document.createElement("div");
  icon.className = "search-empty-icon";
  icon.append(makeIcon(iconName));
  const heading = document.createElement("strong");
  heading.textContent = title;
  const description = document.createElement("span");
  description.textContent = detail;
  wrapper.append(icon, heading, description);
  return wrapper;
}

function setLoading(visible, title = "Открываю архив…", detail = "Читаю HTML-файлы на этом устройстве") {
  elements.loadingTitle.textContent = title;
  elements.loadingDetail.textContent = detail;
  elements.loadingScreen.hidden = !visible;
}

function showToast(message, type = "info") {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = typeof translateText === "function" ? translateText(message) : message;
  elements.toast.classList.toggle("is-error", type === "error");
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 3600);
}

function disposeObjectUrls() {
  for (const url of state.objectUrls.values()) URL.revokeObjectURL(url);
  state.objectUrls.clear();
}

function getObjectUrl(file) {
  if (!file) return "";
  if (!state.objectUrls.has(file)) state.objectUrls.set(file, URL.createObjectURL(file));
  return state.objectUrls.get(file);
}

function getLatestMessage(chat) {
  return chat.messages[chat.messages.length - 1] || null;
}

function getMessagePreview(message) {
  if (!message) return "Нет сообщений";
  const preview = message.text || message.media.map((item) => item.label || "Вложение").join(", ")
    || message.links?.map((item) => item.text || item.url).join(", ")
    || message.forwarded
    || message.reply;
  return preview || "Событие чата";
}

function displayArchiveName(name) {
  const clean = normalizeText(name).replace(/[\\/]+$/, "");
  return clean || "Архив Telegram";
}

function inferMimeType(file, filePath) {
  if (file?.type) return file.type;
  const extension = getBaseName(filePath).split(".").pop().toLowerCase();
  const types = {
    jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp",
    mp4: "video/mp4", webm: "video/webm", mp3: "audio/mpeg", ogg: "audio/ogg", opus: "audio/ogg",
    wav: "audio/wav", pdf: "application/pdf", txt: "text/plain"
  };
  return types[extension] || "application/octet-stream";
}

function parseEntriesWithWorker(htmlEntries, metadata, archiveName) {
  return new Promise((resolve, reject) => {
    let worker;
    let nextIndex = 0;
    let settled = false;

    try {
      worker = new Worker(new URL("parser-worker.js", window.location.href));
    } catch (error) {
      reject(new Error(`Не удалось запустить поток разбора HTML: ${error.message}`));
      return;
    }

    function finish(error, payload) {
      if (settled) return;
      settled = true;
      worker.terminate();
      if (error) reject(error);
      else resolve(payload);
    }

    async function sendNextPage() {
      if (settled) return;
      if (nextIndex >= htmlEntries.length) {
        worker.postMessage({ type: "finish" });
        return;
      }
      const entry = htmlEntries[nextIndex];
      nextIndex += 1;
      try {
        const html = await entry.file.text();
        worker.postMessage({ type: "page", path: entry.path, html });
        elements.loadingDetail.textContent = `Обработано HTML-файлов: ${(nextIndex - 1).toLocaleString("ru-RU")} из ${htmlEntries.length.toLocaleString("ru-RU")}`;
      } catch {
        console.warn("Не удалось прочитать HTML-страницу:", entry.path);
        worker.postMessage({ type: "skip", path: entry.path });
      }
    }

    worker.onmessage = (event) => {
      const message = event.data || {};
      if (message.type === "ready" || message.type === "page-ready" || message.type === "page-error") {
        if (message.type === "page-error") console.warn("Не удалось разобрать HTML-страницу:", message.path, message.message);
        if (message.type === "page-ready") {
          elements.loadingDetail.textContent = `Обработано HTML-файлов: ${nextIndex.toLocaleString("ru-RU")} из ${htmlEntries.length.toLocaleString("ru-RU")}`;
        }
        sendNextPage();
      } else if (message.type === "result") {
        finish(null, message.payload);
      } else if (message.type === "error") {
        finish(new Error(message.message || "Не удалось разобрать HTML-экспорт."));
      }
    };
    worker.onerror = (event) => finish(new Error(event.message || "Поток разбора HTML завершился с ошибкой."));
    worker.postMessage({ type: "start", archiveName, fileMetadata: metadata });
  });
}

function hydrateArchive(payload, fileByPath = new Map(), fileByName = new Map(), archiveId = null, archiveName = "") {
  const mediaIndexEntries = [];
  for (const chat of payload.chats || []) {
    chat.archiveId = archiveId;
    chat.archiveName = archiveName || payload.archiveName || "Архив Telegram";
    if (typeof chat.latestDate === "number") chat.latestDate = new Date(chat.latestDate);
    for (let messageIndex = 0; messageIndex < (chat.messages || []).length; messageIndex += 1) {
      const message = chat.messages[messageIndex];
      message.date = typeof message.date === "number" && Number.isFinite(message.date) ? new Date(message.date) : null;
      message.dateKey = message.date
        ? `${message.date.getFullYear()}-${message.date.getMonth()}-${message.date.getDate()}`
        : "";
      message.dayLabel = message.date ? formatDay(message.date) : "";
      message.timeLabel = message.date ? formatTime(message.date) : (message.timeLabel || "");
      message.media = Array.isArray(message.media) ? message.media : [];
      message.links = Array.isArray(message.links) ? message.links : [];
      message.reactions = Array.isArray(message.reactions) ? message.reactions : [];
      for (const media of message.media) {
        media.archiveId = archiveId;
        media.file = media.exists ? findLocalFile(media.path, fileByPath, fileByName) : null;
        media.thumbFile = media.thumb ? findLocalFile(media.thumb, fileByPath, fileByName) : null;
        mediaIndexEntries.push({
          kind: "media",
          media,
          category: mediaCategory({ media }),
          chat,
          message,
          messageIndex,
          date: message.date,
          sender: message.sender || "Неизвестный отправитель",
          caption: message.text || ""
        });
      }
      for (const link of message.links) {
        mediaIndexEntries.push({
          kind: "link",
          link,
          category: "link",
          chat,
          message,
          messageIndex,
          date: message.date,
          sender: message.sender || "Неизвестный отправитель",
          caption: link.text || link.url
        });
      }
      const links = message.links.map((link) => `${link.text || ""} ${link.url || ""}`).join(" ");
      message.searchText = normalizeText([message.sender, message.text, message.reply, message.forwarded,
        ...message.media.map((item) => item.label), links,
        ...message.reactions.map((item) => item.emoji)].filter(Boolean).join(" "));
      message.searchTextLower = message.searchText.toLocaleLowerCase("ru-RU");
      message.textLower = normalizeText(message.text).toLocaleLowerCase("ru-RU");
      message.senderLower = normalizeText(message.sender).toLocaleLowerCase("ru-RU");
    }
  }
  mediaIndexEntries.sort((a, b) => {
    const timeA = a.date ? a.date.getTime() : 0;
    const timeB = b.date ? b.date.getTime() : 0;
    return timeB - timeA || a.messageIndex - b.messageIndex;
  });
  payload.mediaIndexEntries = mediaIndexEntries;
  return payload.chats || [];
}

function getMediaSource(media) {
  if (!media || !media.exists) return "";
  const archiveId = media.archiveId || state.archiveId;
  if (archiveId && window.telegramArchive) return window.telegramArchive.mediaUrl(archiveId, media.path);
  return media.file ? getObjectUrl(media.file) : "";
}

function getMediaThumbSource(media) {
  if (!media) return "";
  const archiveId = media.archiveId || state.archiveId;
  if (media.thumb) {
    if (archiveId && window.telegramArchive) return window.telegramArchive.mediaUrl(archiveId, media.thumb);
    return media.thumbFile ? getObjectUrl(media.thumbFile) : "";
  }
  if (archiveId
    && media.exists
    && window.telegramArchive?.thumbUrl
    && !isStickerAttachment(media)
    && (isImageAttachment(media) || isVideoAttachment(media))) {
    return window.telegramArchive.thumbUrl(archiveId, media.path);
  }
  return "";
}

async function loadArchive(entries, archiveName) {
  const htmlEntries = entries
    .filter((entry) => /^messages(?:\d+)?\.html?$/i.test(getBaseName(entry.path)))
    .sort((a, b) => a.path.localeCompare(b.path, "ru", { numeric: true, sensitivity: "base" }));

  if (!htmlEntries.length) {
    throw new Error("В выбранной папке не найдены messages.html или messages2.html. Выберите папку экспорта Telegram Desktop.");
  }

  setLoading(true, "Открываю архив…", `Найдено HTML-файлов: ${htmlEntries.length.toLocaleString("ru-RU")}`);
  const fileByPath = new Map();
  const fileByName = new Map();
  const metadata = [];
  for (const entry of entries) {
    const relativePath = normalizePath(entry.path);
    if (!relativePath) continue;
    const file = entry.file || null;
    const size = Number(file?.size) || Number(entry.size) || 0;
    const type = inferMimeType(file, relativePath);
    metadata.push({ path: relativePath, size, type });
    if (file) {
      fileByPath.set(fileMapKey(relativePath), file);
      const basename = fileMapKey(getBaseName(relativePath));
      if (!fileByName.has(basename)) fileByName.set(basename, []);
      fileByName.get(basename).push(file);
    }
  }

  try {
    const payload = await parseEntriesWithWorker(htmlEntries, metadata, archiveName);
    payload.archiveName = displayArchiveName(archiveName);
    payload.archiveId = null;
    applyArchivePayload(payload, fileByPath, fileByName);
  } catch (error) {
    setLoading(false);
    throw error;
  }
}

function applyArchivePayload(payload, fileByPath = new Map(), fileByName = new Map()) {
  closeViewer();
  const archiveId = payload.archiveId || `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const archiveName = displayArchiveName(payload.archiveName || "Архив Telegram");
  const archiveRoot = payload.archiveRoot || archiveName;
  const incomingChats = hydrateArchive(payload, fileByPath, fileByName, archiveId, archiveName)
    .filter((chat) => chat.messages.length > 0);
  if (!incomingChats.length) throw new Error("Не удалось найти сообщения в выбранном HTML-экспорте.");

  for (const chat of incomingChats) {
    chat.key = `${archiveId}:${chat.key}`;
    chat.archiveRoot = archiveRoot;
    restoreStoredPosition(chat);
    applyStoredBookmarks(chat);
    chat.searchIndex = null;
    chat.searchIndexReady = false;
    chat.searchIndexStatus = "idle";
    scheduleSearchIndex(chat);
  }

  const sameArchive = state.chats.some((chat) => (chat.archiveRoot || chat.archiveName) === archiveRoot);
  if (!state.chats.length) disposeObjectUrls();
  const keptChats = sameArchive
    ? state.chats.filter((chat) => (chat.archiveRoot || chat.archiveName) !== archiveRoot)
    : state.chats;
  const keptEntries = sameArchive
    ? state.mediaIndexEntries.filter((entry) => (entry.chat.archiveRoot || entry.chat.archiveName) !== archiveRoot)
    : state.mediaIndexEntries;

  state.chats = [...keptChats, ...incomingChats];
  state.chats.sort((a, b) => {
    const timeA = a.latestDate ? a.latestDate.getTime() : 0;
    const timeB = b.latestDate ? b.latestDate.getTime() : 0;
    return timeB - timeA || a.name.localeCompare(b.name, "ru", { sensitivity: "base" });
  });
  state.activeChatKey = incomingChats[0].key;
  state.archiveId = archiveId;
  state.fileByPath = fileByPath;
  state.fileByName = fileByName;
  state.mediaIndexEntries = [...keptEntries, ...(payload.mediaIndexEntries || [])];
  const archiveRoots = new Set(state.chats.map((chat) => chat.archiveRoot || chat.archiveName).filter(Boolean));
  state.archiveName = archiveRoots.size > 1 ? "Открытые чаты" : archiveName;
  state.searchOpen = false;
  state.searchQuery = "";
  state.searchMatches = [];
  state.searchResultIndex = -1;
  state.jumpMessageId = "";
  state.jumpMessageIndex = -1;
  state.unreadStartIndex = -1;
  state.mediaFilter = "all";
  state.mediaVisible = [];
  state.mediaRows = [];
  state.mediaRowsSource = null;
  state.mediaRowOffsets = [];
  state.viewerIndex = -1;
  elements.chatSearch.value = "";
  elements.chatSearch.disabled = false;
  elements.messageSearchInput.value = "";
  elements.searchScope.value = "current";
  elements.searchSender.value = "";
  elements.searchDateFrom.value = "";
  elements.searchDateTo.value = "";
  delete elements.searchDateFrom.dataset.isoDate;
  delete elements.searchDateTo.dataset.isoDate;
  elements.searchAttachmentType.value = "";
  elements.searchMediaOnly.checked = false;
  elements.searchBookmarks.checked = false;
  elements.searchSort.value = "relevance";
  elements.mediaSearchInput.value = "";
  elements.mediaDateFrom.value = "";
  elements.mediaDateTo.value = "";
  delete elements.mediaDateFrom.dataset.isoDate;
  delete elements.mediaDateTo.dataset.isoDate;
  elements.mediaSender.value = "";
  elements.mediaAllChats.checked = false;
  elements.globalSearchBar.hidden = true;
  elements.searchPanel.hidden = true;
  elements.mediaView.hidden = true;
  elements.threadView.hidden = false;
  elements.welcomeScreen.hidden = true;
  elements.conversationHeader.hidden = false;
  elements.archiveSummary.hidden = false;
  elements.archiveName.textContent = state.archiveName;
  const messageCount = state.chats.reduce((sum, chat) => sum + chat.messages.length, 0);
  elements.archiveCount.textContent = `${formatCount(state.chats.length, "чат", "чата", "чатов")} · ${formatCount(messageCount, "сообщение", "сообщения", "сообщений")}`;
  elements.menuClear.disabled = false;
  elements.menuExportChat.disabled = false;
  elements.menuExportHtml.disabled = false;
  elements.menuExportPdf.disabled = false;
  elements.menuExportAll.disabled = false;
  elements.menuExportAllFiles.disabled = false;
  elements.mediaAllChatsLabel.hidden = state.chats.length < 2;
  elements.appShell.classList.toggle("show-conversation", window.matchMedia("(max-width: 580px)").matches);
  for (const tab of elements.mediaTabs.querySelectorAll(".media-tab")) {
    const active = tab.dataset.mediaType === "all";
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  }

  renderChats();
  selectChat(state.activeChatKey);
  refreshRecentFolders();
  setLoading(false);
  document.documentElement.dataset.archiveSource = payload.fromCache ? "cache" : "parse";
  document.documentElement.dataset.archiveScan = payload.scanCached ? "cache" : "full";
  const skippedNote = payload.skippedFiles
    ? ` ${t("Пропущено повреждённых страниц:")} ${formatCount(payload.skippedFiles, "страница", "страницы", "страниц")}.`
    : "";
  showToast(`${t("Загружено:")} ${formatCount(incomingChats.length, "чат", "чата", "чатов")} ${t("и")} ${formatCount(incomingChats.reduce((sum, chat) => sum + chat.messages.length, 0), "сообщение", "сообщения", "сообщений")}. ${t("Открыто всего:")} ${formatCount(state.chats.length, "чат", "чата", "чатов")}.${skippedNote}`);
}

async function readDirectoryHandle(directoryHandle, prefix = "") {
  const entries = [];
  for await (const [name, handle] of directoryHandle.entries()) {
    const path = prefix ? `${prefix}/${name}` : name;
    if (handle.kind === "directory") {
      const nested = await readDirectoryHandle(handle, path);
      for (const entry of nested) entries.push(entry);
    } else if (handle.kind === "file") {
      entries.push({ file: await handle.getFile(), path });
    }
  }
  return entries;
}

function openFolderInput() {
  elements.menuPopover.hidden = true;
  elements.folderInput.value = "";
  elements.folderInput.click();
}

async function chooseFolder() {
  elements.menuPopover.hidden = true;
  closeDatePicker();
  if (window.telegramArchive) {
    try {
      setLoading(true, "Читаю папку…", "Ищу HTML-страницы экспорта и индексирую вложения");
      const payload = await window.telegramArchive.chooseFolder();
      if (payload) applyArchivePayload(payload);
      else setLoading(false);
    } catch (error) {
      setLoading(false);
      showToast(error.message || "Не удалось открыть выбранную папку.", "error");
    }
    return;
  }
  if (window.showDirectoryPicker && window.isSecureContext) {
    let handle;
    try {
      handle = await window.showDirectoryPicker({ id: "telegram-archive", mode: "read" });
    } catch (error) {
      if (error?.name === "AbortError") return;
      console.warn("Выбор папки через системное окно недоступен:", error);
      openFolderInput();
      return;
    }

    try {
      setLoading(true, "Читаю папку…", "Ищу файлы экспорта Telegram");
      const entries = await readDirectoryHandle(handle);
      await loadArchive(entries, handle.name);
    } catch (error) {
      setLoading(false);
      showToast(error.message || "Не удалось открыть выбранную папку.", "error");
    }
    return;
  }
  openFolderInput();
}

function openHtmlInput() {
  elements.menuPopover.hidden = true;
  elements.htmlInput.value = "";
  elements.htmlInput.click();
}

function makeChatRow(chat) {
  const button = document.createElement("button");
  button.className = "chat-row";
  button.type = "button";
  button.dataset.chatKey = chat.key;
  button.setAttribute("aria-label", `${chat.name}, ${formatCount(chat.messages.length, "сообщение", "сообщения", "сообщений")}`);
  button.title = chat.archiveName ? `${chat.name} · ${chat.archiveName}` : chat.name;

  const avatar = makeAvatar(chat.name, "", chat.avatarPath);
  const copy = document.createElement("span");
  copy.className = "chat-row-copy";

  const header = document.createElement("span");
  header.className = "chat-row-head";
  const title = document.createElement("strong");
  title.className = "chat-title";
  title.textContent = chat.name;
  const latest = getLatestMessage(chat);
  const time = document.createElement("span");
  time.className = "chat-time";
  time.textContent = latest ? formatSidebarDate(latest.date) : "";
  header.append(title, time);

  const preview = document.createElement("span");
  preview.className = "chat-row-preview";
  if (latest?.sender) {
    const sender = document.createElement("span");
    sender.className = "preview-sender";
    sender.textContent = `${latest.sender}: `;
    preview.append(sender);
  }
  preview.append(document.createTextNode(getMessagePreview(latest)));

  copy.append(header, preview);
  button.append(avatar, copy);
  button.addEventListener("click", () => selectChat(chat.key));
  return button;
}

function renderChats() {
  const filter = elements.chatSearch.value.trim().toLocaleLowerCase("ru-RU");
  const visibleChats = state.chats.filter((chat) => {
    if (!filter) return true;
    const latest = getLatestMessage(chat);
    return `${chat.name} ${latest?.searchText || ""}`.toLocaleLowerCase("ru-RU").includes(filter);
  });

  elements.chatList.replaceChildren();
  elements.sidebarEmpty.hidden = state.chats.length > 0;
  if (!state.chats.length) {
    elements.chatList.append(elements.sidebarEmpty);
    return;
  }
  if (!visibleChats.length) {
    const empty = document.createElement("div");
    empty.className = "sidebar-no-results";
    empty.textContent = "Чаты не найдены. Попробуйте изменить запрос.";
    elements.chatList.append(empty);
    return;
  }
  const fragment = document.createDocumentFragment();
  for (const chat of visibleChats) {
    const row = makeChatRow(chat);
    row.classList.toggle("is-active", chat.key === state.activeChatKey);
    fragment.append(row);
  }
  elements.chatList.append(fragment);
}

function syncChatSelection() {
  for (const row of elements.chatList.querySelectorAll(".chat-row")) {
    row.classList.toggle("is-active", row.dataset.chatKey === state.activeChatKey);
  }
}

function rememberChatPosition() {
  const chat = getActiveChat();
  if (!chat || elements.threadView.hidden || !chat.messages.length) return;
  const scroller = elements.messageScroller;
  const top = scroller.getBoundingClientRect().top;
  const bottom = scroller.getBoundingClientRect().bottom;
  let index = state.windowStart;
  let lastVisible = state.windowStart;
  let foundTop = false;
  for (const node of elements.messageStack.children) {
    if (node.dataset?.index === undefined) continue;
    const nodeIndex = Number(node.dataset.index);
    const rect = node.getBoundingClientRect();
    if (!foundTop && rect.bottom > top) {
      index = nodeIndex;
      foundTop = true;
    }
    if (rect.top < bottom) lastVisible = nodeIndex;
    else if (foundTop) break;
  }
  chat.lastIndex = index;
  chat.lastReadIndex = lastVisible;
  chat.previousReadIndex = lastVisible;
  saveStoredPosition(chat, index, lastVisible);
}

function getActiveChat() {
  return state.chats.find((chat) => chat.key === state.activeChatKey) || null;
}

function findMessageIndexById(chat, messageId) {
  if (!chat || !messageId) return -1;
  const normalized = String(messageId).startsWith("message") ? String(messageId) : `message${messageId}`;
  return chat.messages.findIndex((item) => item.id === messageId
    || item.id === normalized
    || (Array.isArray(item.albumIds) && (item.albumIds.includes(messageId) || item.albumIds.includes(normalized))));
}

function selectChat(key, targetMessageId = "", requestedIndex = -1, fromSearchResult = false) {
  const chat = state.chats.find((item) => item.key === key);
  if (!chat) return;
  if (key !== state.activeChatKey) {
    rememberChatPosition();
    state.threadAvgHeight = 92;
  }
  stopAllMediaPlayback();
  state.activeChatKey = key;
  if (chat.archiveId) state.archiveId = chat.archiveId;
  state.jumpMessageId = targetMessageId || "";
  state.jumpMessageIndex = Number.isInteger(requestedIndex) ? requestedIndex : -1;
  elements.welcomeScreen.hidden = true;
  elements.threadView.hidden = false;
  elements.searchPanel.hidden = true;
  elements.mediaView.hidden = true;
  elements.conversationHeader.hidden = false;
  elements.appShell.classList.toggle("show-conversation", window.matchMedia("(max-width: 580px)").matches);
  updateHeader(chat);

  const foundById = targetMessageId
    ? findMessageIndexById(chat, targetMessageId)
    : -1;
  let targetIndex = foundById >= 0 ? foundById : state.jumpMessageIndex;
  const explicitJump = Boolean(targetMessageId) || (Number.isInteger(requestedIndex) && requestedIndex >= 0);
  state.unreadStartIndex = -1;
  if (!explicitJump
    && Number.isInteger(chat.previousReadIndex)
    && chat.previousReadIndex >= 0
    && chat.previousReadIndex < chat.messages.length - 1) {
    state.unreadStartIndex = chat.previousReadIndex + 1;
    const unreadCount = chat.messages.length - state.unreadStartIndex;
    if (unreadCount > 0) {
      window.setTimeout(() => {
        if (getActiveChat() === chat) showToast(`Новых сообщений: ${unreadCount}.`);
      }, 250);
    }
  }
  const isRestore = targetIndex < 0
    && !targetMessageId
    && Number.isInteger(chat.lastIndex)
    && chat.lastIndex >= 0
    && chat.lastIndex < chat.messages.length;
  if (isRestore) targetIndex = chat.lastIndex;
  if (targetIndex >= 0) {
    state.windowStart = Math.max(0, targetIndex - 60);
    state.windowEnd = Math.min(chat.messages.length, Math.max(state.windowStart + 90, targetIndex + 80));
  } else {
    state.windowEnd = chat.messages.length;
    state.windowStart = Math.max(0, state.windowEnd - 220);
  }

  syncChatSelection();
  renderThread(isRestore ? "restore" : (targetIndex >= 0 ? "target" : "bottom"), targetMessageId, targetIndex);
  if (isRestore) {
    for (const node of elements.messageStack.querySelectorAll(".jump-highlight")) {
      node.classList.remove("jump-highlight");
    }
    state.jumpMessageId = "";
    state.jumpMessageIndex = -1;
  }
  elements.globalSearchBar.hidden = !state.searchOpen;
  if (state.searchOpen) {
    if (!fromSearchResult) {
      state.searchResultIndex = -1;
      updateSearchSenderOptions();
      renderSearchResults(elements.messageSearchInput.value);
    } else {
      updateSearchCounter();
    }
  }
  elements.chatInfoPopover.hidden = true;
}

function updateHeader(chat) {
  elements.headerAvatar.replaceChildren(makeAvatar(chat.name, "", chat.avatarPath));
  elements.headerChatName.textContent = chat.name;
  elements.headerProfileButton?.setAttribute("aria-expanded", "false");
  const latest = getLatestMessage(chat);
  const dateText = latest?.date
    ? `${t("Последнее сообщение")} ${formatSidebarDate(latest.date)}`
    : t("Архивная переписка");
  elements.headerChatStatus.textContent = `${formatCount(chat.messages.length, "сообщение", "сообщения", "сообщений")} · ${dateText}`;
}

function makeLoadButton(direction) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "load-messages";
  const isOlder = direction === "older";
  button.append(makeIcon(isOlder ? "arrowUp" : "arrowDown"));
  const text = document.createElement("span");
  text.textContent = isOlder ? "Показать предыдущие сообщения" : "Показать следующие сообщения";
  button.append(text);
  button.addEventListener("click", () => {
    const chat = getActiveChat();
    if (!chat) return;
    if (isOlder) {
      state.windowStart = Math.max(0, state.windowStart - 200);
      if (state.windowEnd - state.windowStart > 700) state.windowEnd = Math.max(state.windowStart + 300, state.windowEnd - 200);
      renderThread("preserve-top");
    } else {
      state.windowEnd = Math.min(chat.messages.length, state.windowEnd + 200);
      if (state.windowEnd - state.windowStart > 700) state.windowStart = Math.min(state.windowEnd - 300, state.windowStart + 200);
      renderThread("preserve-bottom");
    }
  });
  return button;
}

function makeUnreadDivider() {
  const divider = document.createElement("div");
  divider.className = "new-messages-divider";
  divider.setAttribute("role", "separator");
  const pill = document.createElement("span");
  pill.className = "new-messages-pill";
  pill.textContent = "Новые сообщения";
  divider.append(pill);
  return divider;
}

function makeDaySeparator(label, date = null) {
  const separator = document.createElement("div");
  separator.className = "day-separator";
  const pill = document.createElement(date ? "button" : "span");
  if (date) {
    pill.type = "button";
    pill.className = "day-pill";
    pill.title = "Открыть календарь и перейти к дате";
    pill.setAttribute("aria-label", `${label}. Открыть календарь`);
    pill.addEventListener("click", () => openDateJump(pill, dateToIso(date)));
  } else {
    pill.className = "day-pill";
  }
  pill.textContent = label;
  separator.append(pill);
  return separator;
}

function appendHighlightedText(parent, value, query = state.searchQuery) {
  const text = String(value || "");
  const needle = String(query || "").trim();
  if (!needle) {
    parent.append(document.createTextNode(text));
    return;
  }
  const lowerText = text.toLocaleLowerCase("ru-RU");
  const lowerNeedle = needle.toLocaleLowerCase("ru-RU");
  let cursor = 0;
  let match = lowerText.indexOf(lowerNeedle, cursor);
  while (match >= 0) {
    if (match > cursor) parent.append(document.createTextNode(text.slice(cursor, match)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(match, match + needle.length);
    parent.append(mark);
    cursor = match + needle.length;
    match = lowerText.indexOf(lowerNeedle, cursor);
  }
  if (cursor < text.length) parent.append(document.createTextNode(text.slice(cursor)));
}

function appendRichNodes(parent, nodes, query = state.searchQuery) {
  const allowed = new Set(["b", "strong", "i", "em", "u", "s", "del", "ins", "code", "pre", "blockquote"]);
  for (const rich of nodes || []) {
    if (!rich || typeof rich !== "object") continue;
    if (rich.type === "text") {
      appendHighlightedText(parent, rich.value, query);
      continue;
    }
    if (rich.type === "br") {
      parent.append(document.createElement("br"));
      continue;
    }
    if (rich.type === "link") {
      const link = document.createElement("button");
      link.type = "button";
      link.className = "rich-link";
      link.title = rich.href ? "Скопировать ссылку (внешний переход отключён)" : "Ссылка из экспорта";
      appendRichNodes(link, rich.children, query);
      if (rich.href) {
        link.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(rich.href);
            showToast("Ссылка скопирована. Внешние страницы не открываются в архиве.");
          } catch {
            showToast("Не удалось скопировать ссылку.", "error");
          }
        });
      } else {
        link.disabled = true;
      }
      parent.append(link);
      continue;
    }
    if (rich.type === "spoiler") {
      const spoiler = document.createElement("span");
      spoiler.className = "spoiler";
      appendRichNodes(spoiler, rich.children, query);
      parent.append(spoiler);
      continue;
    }
    if (allowed.has(rich.type)) {
      const node = document.createElement(rich.type);
      appendRichNodes(node, rich.children, query);
      parent.append(node);
    } else {
      appendRichNodes(parent, rich.children, query);
    }
  }
}

function mediaIconName(kind) {
  if (kind === "photo" || kind === "image" || kind === "gif" || kind === "sticker") return "image";
  if (kind === "video") return "video";
  if (kind === "audio") return "audio";
  if (kind === "link") return "link";
  return "file";
}

function mediaExtension(item) {
  return getBaseName(item?.path || item?.label || "").split(".").pop().toLowerCase();
}

function isImageAttachment(item) {
  if (item?.kind === "sticker") return false;
  return String(item?.mimeType || "").startsWith("image/")
    || /^(?:jpe?g|png|gif|webp|bmp|avif|tiff?)$/.test(mediaExtension(item))
    || item?.kind === "photo"
    || item?.kind === "image";
}

function isVideoAttachment(item) {
  return item?.kind === "video"
    || String(item?.mimeType || "").startsWith("video/")
    || /^(?:mp4|m4v|webm|mov|avi|mkv)$/.test(mediaExtension(item));
}

function isAudioAttachment(item) {
  return item?.kind === "audio"
    || String(item?.mimeType || "").startsWith("audio/")
    || /^(?:mp3|m4a|ogg|oga|opus|wav|flac|aac|wma)$/.test(mediaExtension(item));
}

function isStickerAttachment(item) {
  return item?.kind === "sticker";
}

function stickerFormat(item) {
  const extension = mediaExtension(item);
  if (extension === "tgs" || extension === "json") return "tgs";
  if (String(item?.mimeType || "").startsWith("video/") || /^(?:webm|mp4|mov)$/.test(extension)) return "video";
  return "image";
}

const tgsHosts = new Set();
const tgsAnimationData = new Map();

function disposeTgsHosts(force = false) {
  for (const host of [...tgsHosts]) {
    if (!force && host.isConnected) continue;
    host._tgsCleanup?.();
    tgsHosts.delete(host);
  }
}

async function loadTgsAnimation(source) {
  if (!source) throw new Error("Стикер недоступен.");
  if (tgsAnimationData.has(source)) return tgsAnimationData.get(source);
  const promise = (async () => {
    const response = await fetch(source);
    if (!response.ok) throw new Error("Не удалось прочитать стикер.");
    const compressed = await response.arrayBuffer();
    const bytes = new Uint8Array(compressed);
    let payload = compressed;
    if (bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
      if (typeof DecompressionStream === "undefined") throw new Error("Распаковка стикеров не поддерживается.");
      const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
      payload = await new Response(stream).arrayBuffer();
    }
    return JSON.parse(new TextDecoder().decode(payload));
  })();
  tgsAnimationData.set(source, promise);
  promise.catch(() => tgsAnimationData.delete(source));
  return promise;
}

function attachTgsSticker(container, source, className = "tgs-sticker") {
  const host = document.createElement("div");
  host.className = className;
  container.append(host);
  tgsHosts.add(host);
  let animation = null;
  let observer = null;
  const cleanup = () => {
    observer?.disconnect();
    animation?.destroy();
    animation = null;
    tgsHosts.delete(host);
  };
  host._tgsCleanup = cleanup;
  loadTgsAnimation(source).then((data) => {
    if (!host.isConnected || !window.lottie) return;
    animation = window.lottie.loadAnimation({
      container: host,
      renderer: "svg",
      loop: true,
      autoplay: false,
      animationData: data
    });
    animation.addEventListener("DOMLoaded", () => {
      host.classList.add("is-ready");
      if (host.isConnected) animation.play();
    });
    observer = new IntersectionObserver((entries) => {
      if (!animation) return;
      for (const entry of entries) {
        if (entry.isIntersecting) animation.play();
        else animation.pause();
      }
    }, { rootMargin: "160px" });
    observer.observe(host);
  }).catch(() => {
    host.classList.add("is-broken");
    container.classList.add("is-broken");
    cleanup();
  });
  return host;
}

function isVoiceAttachment(item) {
  return isAudioAttachment(item) && Boolean(item?.voice);
}

function isVisualMediaItem(item) {
  if (!item) return false;
  if (isStickerAttachment(item) || isVoiceAttachment(item) || isAudioAttachment(item)) return false;
  return isImageAttachment(item) || isVideoAttachment(item);
}

function durationToSeconds(value) {
  const parts = String(value || "").trim().split(":").map(Number);
  if (!parts.length || parts.some((part) => !Number.isFinite(part))) return 0;
  return parts.reduce((total, part) => total * 60 + part, 0);
}

function formatPlaybackTime(value) {
  const seconds = Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function formatMiniTime(value) {
  const seconds = Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function miniRateLabel(value) {
  const rate = Number(value) || 1;
  return `${Number.isInteger(rate) ? rate : rate.toFixed(1)}X`;
}

function miniTitleFor(entry) {
  const message = entry?.message || {};
  const sender = message.sender || entry?.chat?.name || "Медиа";
  let when = message.timeLabel || "";
  if (message.date) {
    const time = message.timeLabel || formatTime(message.date);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const target = new Date(message.date.getFullYear(), message.date.getMonth(), message.date.getDate()).getTime();
    const days = Math.round((today - target) / 86400000);
    if (days === 0) when = `сегодня в ${time}`;
    else if (days === 1) when = `вчера в ${time}`;
    else when = `${new Intl.DateTimeFormat(uiLocale(), { day: "numeric", month: "short" }).format(message.date)} ${t("в")} ${time}`;
  }
  return `${sender} ${when}`.trim();
}

function miniPlaylistFor(entry) {
  if (!entry?.chat) return [];
  return state.mediaIndexEntries
    .filter((item) => item.chat.key === entry.chat.key
      && item.kind === "media"
      && item.media?.exists
      && (item.media.voice || item.media.round))
    .slice()
    .sort((a, b) => a.messageIndex - b.messageIndex);
}

function syncMiniPlayer() {
  if (!miniSession) return;
  const element = miniSession.element;
  const playing = miniSession.isPlaying();
  const rate = element.playbackRate || 1;
  const muted = element.muted || element.volume === 0;
  const volumeValue = Math.round((muted ? 0 : element.volume) * 100);
  elements.miniTime.textContent = formatMiniTime(element.currentTime);
  const uiKey = `${playing}|${rate}|${muted}|${volumeValue}|${miniSession.playlistLength || 0}`;
  if (miniSession.uiKey === uiKey) return;
  miniSession.uiKey = uiKey;
  elements.miniPlay.innerHTML = icons[playing ? "pause" : "play"];
  elements.miniPlay.setAttribute("aria-label", playing ? "Пауза" : "Воспроизвести");
  elements.miniPlay.title = playing ? "Пауза" : "Воспроизвести";
  elements.miniSpeed.textContent = miniRateLabel(rate);
  elements.miniSpeed.setAttribute("aria-label", `Скорость ${miniRateLabel(rate)}`);
  elements.miniMute.innerHTML = icons[muted ? "mute" : "volume"];
  elements.miniMute.classList.toggle("is-muted", muted);
  elements.miniMute.setAttribute("aria-label", muted ? "Включить звук" : "Выключить звук");
  elements.miniVolumeRange.value = String(volumeValue);
  if (elements.miniVolumeValue) elements.miniVolumeValue.textContent = `${volumeValue}%`;
  elements.miniPrevious.disabled = (miniSession.playlistLength || 0) < 2;
  elements.miniNext.disabled = (miniSession.playlistLength || 0) < 2;
}

function hideMiniPlayer() {
  if (miniVolumeListener && miniSession) {
    miniSession.element.removeEventListener("volumechange", miniVolumeListener);
  }
  miniVolumeListener = null;
  miniSession = null;
  elements.miniPlayer.hidden = true;
  document.body.classList.remove("mini-player-open");
}

function bindMiniSession(session) {
  if (miniVolumeListener && miniSession) {
    miniSession.element.removeEventListener("volumechange", miniVolumeListener);
  }
  if (miniSession && miniSession !== session && miniSession.fallback) miniSession.stop();
  miniSession = session;
  session.playlistLength = miniPlaylistFor(session.entry).length;
  session.uiKey = "";
  miniVolumeListener = () => syncMiniPlayer();
  session.element.addEventListener("volumechange", miniVolumeListener);
  elements.miniTitle.textContent = session.title || miniTitleFor(session.entry);
  elements.miniPlayer.hidden = false;
  document.body.classList.add("mini-player-open");
  syncMiniPlayer();
}

function showMiniPlayer(session) {
  if (!session?.miniEnabled) return;
  if (miniSession === session && !elements.miniPlayer.hidden) {
    syncMiniPlayer();
    return;
  }
  bindMiniSession(session);
}

function createFallbackSession(entry) {
  const source = getMediaSource(entry?.media);
  if (!source) return null;
  const element = document.createElement(entry.media.round ? "video" : "audio");
  element.className = "mini-fallback-media";
  element.preload = "metadata";
  element.src = source;
  element.playsInline = true;
  applyStoredVolume(element, volumeCategoryForMedia(entry.media));
  document.body.append(element);
  const session = {
    entry,
    media: entry.media,
    element,
    title: miniTitleFor(entry),
    miniEnabled: true,
    fallback: true,
    play: () => element.play(),
    pause: () => element.pause(),
    stop: () => {
      element.pause();
      element.remove();
    },
    isPlaying: () => !element.paused,
    setRate: (rate) => { element.playbackRate = rate; }
  };
  element.addEventListener("timeupdate", () => {
    if (miniSession === session) syncMiniPlayer();
  });
  element.addEventListener("play", () => showMiniPlayer(session));
  element.addEventListener("pause", () => {
    if (miniSession === session) syncMiniPlayer();
  });
  element.addEventListener("ended", () => {
    if (miniSession === session) syncMiniPlayer();
  });
  element.addEventListener("error", () => {
    if (miniSession === session) showToast("Не удалось воспроизвести вложение.", "error");
  });
  return session;
}

function startMiniPlayback(entry, options = {}) {
  if (!entry?.media) return;
  if (!getMediaSource(entry.media)) {
    showToast("Файл вложения отсутствует в экспорте.", "error");
    return;
  }
  if (miniSession && miniSession.entry !== entry) miniSession.stop();
  let session = mediaSessionByMedia.get(entry.media);
  if (!session || !session.element.isConnected) session = createFallbackSession(entry);
  if (!session) return;
  bindMiniSession(session);
  if (Number.isFinite(options.startAt) && options.startAt > 0) {
    const applySeek = () => {
      try {
        session.element.currentTime = Math.min(options.startAt, session.element.duration || options.startAt);
      } catch {
        // Ignore seek errors for not-yet-ready media.
      }
    };
    if (Number.isFinite(session.element.duration) && session.element.duration > 0) applySeek();
    else session.element.addEventListener("loadedmetadata", applySeek, { once: true });
  }
  try {
    const result = session.play();
    if (result?.catch) {
      result.catch(() => {
        showToast("Не удалось воспроизвести вложение.", "error");
        hideMiniPlayer();
      });
    }
  } catch {
    showToast("Не удалось воспроизвести вложение.", "error");
    hideMiniPlayer();
  }
}

function stepMiniPlayback(direction) {
  const current = miniSession?.entry;
  if (!current) return;
  const playlist = miniPlaylistFor(current);
  if (playlist.length < 2) return;
  const index = playlist.findIndex((item) => item.media === current.media && item.message === current.message);
  const next = playlist[(Math.max(0, index) + direction + playlist.length) % playlist.length];
  miniSession?.stop();
  startMiniPlayback(next);
}

let activeVoicePlayer = null;
let activeRoundPlayer = null;
const mediaSessionByMedia = new Map();
let miniSession = null;
let miniVolumeListener = null;

function stopActiveVoice(except = null) {
  if (activeVoicePlayer && activeVoicePlayer !== except) activeVoicePlayer.stop();
}

function stopActiveRound(except = null) {
  if (activeRoundPlayer && activeRoundPlayer !== except) activeRoundPlayer.stop();
}

function stopAllMediaPlayback() {
  stopActiveVoice();
  stopActiveRound();
  if (miniSession?.fallback) miniSession.stop();
  hideMiniPlayer();
}

function makeWaveBars(seed, count = 32) {
  const source = String(seed || "voice");
  let hash = hashNumber(source) || 1;
  const bars = [];
  for (let index = 0; index < count; index += 1) {
    hash = (hash * 1103515245 + 12345) & 0x7fffffff;
    const wave = 0.32 + (hash % 68) / 100;
    const envelope = 0.55 + 0.45 * Math.sin((index / Math.max(1, count - 1)) * Math.PI);
    bars.push(Math.max(3, Math.round(wave * envelope * 28)));
  }
  return bars;
}

function buildVolumeControl(mediaElement, options = {}) {
  const control = document.createElement("div");
  control.className = `volume-control${options.className ? ` ${options.className}` : ""}`;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "volume-button";
  const icon = makeIcon(mediaElement.muted ? "mute" : "volume");
  button.append(icon);

  const popover = document.createElement("div");
  popover.className = "volume-popover";
  popover.setAttribute("role", "group");
  popover.setAttribute("aria-label", "Громкость");
  const range = document.createElement("input");
  range.type = "range";
  range.className = "volume-range";
  range.min = "0";
  range.max = "100";
  range.step = "1";
  range.setAttribute("aria-label", "Громкость");
  const percent = document.createElement("span");
  percent.className = "volume-value";
  popover.append(range, percent);
  control.append(button, popover);

  function syncVolume() {
    const muted = mediaElement.muted || mediaElement.volume === 0;
    icon.innerHTML = icons[muted ? "mute" : "volume"];
    button.classList.toggle("is-muted", muted);
    button.setAttribute("aria-label", muted ? "Включить звук" : "Выключить звук");
    const value = Math.round((mediaElement.muted ? 0 : mediaElement.volume) * 100);
    range.value = String(value);
    range.style.setProperty("--volume", `${value}%`);
    percent.textContent = `${value}%`;
  }

  button.addEventListener("click", () => {
    if (mediaElement.muted || mediaElement.volume === 0) {
      mediaElement.muted = false;
      if (mediaElement.volume === 0) mediaElement.volume = 0.7;
    } else {
      mediaElement.muted = true;
    }
    syncVolume();
  });
  range.addEventListener("input", () => {
    const value = Number(range.value) / 100;
    mediaElement.volume = value;
    mediaElement.muted = value === 0;
    syncVolume();
  });
  mediaElement.addEventListener("volumechange", syncVolume);

  syncVolume();
  return control;
}

function buildVoicePlayer(entry, item, options = {}) {
  const player = document.createElement("div");
  player.className = `voice-player${options.large ? " is-large" : ""}`;
  player.setAttribute("role", "group");
  player.setAttribute("aria-label", "Голосовое сообщение");

  const audio = document.createElement("audio");
  audio.preload = "metadata";
  audio.src = getMediaSource(item);
  audio.className = "voice-audio";
  applyStoredVolume(audio, "inline");

  const playButton = document.createElement("button");
  playButton.type = "button";
  playButton.className = "voice-play";
  playButton.setAttribute("aria-label", "Воспроизвести голосовое сообщение");
  const playIcon = makeIcon("play");
  playButton.append(playIcon);

  const track = document.createElement("div");
  track.className = "voice-track";
  track.setAttribute("role", "slider");
  track.setAttribute("tabindex", "0");
  track.setAttribute("aria-label", "Перемотка голосового сообщения");
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuemax", "100");
  track.setAttribute("aria-valuenow", "0");
  const wave = document.createElement("div");
  wave.className = "voice-wave";
  wave.setAttribute("aria-hidden", "true");
  const bars = [];
  for (const height of makeWaveBars(item.path || item.label)) {
    const bar = document.createElement("span");
    bar.className = "voice-bar";
    bar.style.height = `${height}px`;
    wave.append(bar);
    bars.push(bar);
  }
  const progress = document.createElement("span");
  progress.className = "voice-progress";
  progress.setAttribute("aria-hidden", "true");
  track.append(wave, progress);

  const footer = document.createElement("div");
  footer.className = "voice-footer";
  const time = document.createElement("span");
  time.className = "voice-time";
  time.textContent = item.duration || "0:00";
  const tools = document.createElement("div");
  tools.className = "voice-tools";
  const speed = document.createElement("button");
  speed.type = "button";
  speed.className = "voice-speed";
  speed.textContent = "1×";
  speed.setAttribute("aria-label", "Скорость воспроизведения");
  tools.append(speed, buildVolumeControl(audio, { className: "voice-volume" }));
  footer.append(time, tools);

  player.append(audio, playButton, track, footer);

  const knownDuration = durationToSeconds(item.duration);
  let totalSeconds = knownDuration;
  let currentSeconds = 0;
  let playing = false;

  const api = {
    stop() {
      audio.pause();
      audio.currentTime = 0;
      updateProgress();
    }
  };

  function updateProgress() {
    currentSeconds = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    totalSeconds = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : totalSeconds;
    const ratio = totalSeconds > 0 ? Math.min(1, Math.max(0, currentSeconds / totalSeconds)) : 0;
    const visibleBars = Math.round(ratio * bars.length);
    bars.forEach((bar, index) => {
      const played = index < visibleBars;
      if (bar.classList.contains("is-played") !== played) bar.classList.toggle("is-played", played);
    });
    progress.style.width = `${ratio * 100}%`;
    track.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
    track.setAttribute("aria-valuetext", `${formatPlaybackTime(currentSeconds)} из ${formatPlaybackTime(totalSeconds)}`);
    time.textContent = `${
      playing || currentSeconds > 0 ? formatPlaybackTime(currentSeconds) : formatPlaybackTime(totalSeconds)
    }${totalSeconds > 0 && (playing || currentSeconds > 0) ? ` / ${formatPlaybackTime(totalSeconds)}` : ""}`;
  }

  function setPlaying(next) {
    playing = next;
    playIcon.innerHTML = icons[next ? "pause" : "play"];
    playButton.setAttribute("aria-label", next ? "Пауза голосового сообщения" : "Воспроизвести голосовое сообщение");
    player.classList.toggle("is-playing", next);
    if (next) showMiniPlayer(session);
    else if (miniSession === session) syncMiniPlayer();
    updateProgress();
  }

  function togglePlay() {
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    stopActiveVoice(api);
    stopActiveRound();
    activeVoicePlayer = api;
    player.classList.remove("is-broken");
    audio.play().then(() => setPlaying(true)).catch(() => {
      player.classList.add("is-broken");
      setPlaying(false);
    });
  }

  function seekTo(ratio) {
    if (!Number.isFinite(ratio)) return;
    const target = Math.min(1, Math.max(0, ratio));
    if (totalSeconds > 0) {
      audio.currentTime = target * totalSeconds;
      updateProgress();
    }
  }

  playButton.addEventListener("click", togglePlay);
  audio.addEventListener("loadedmetadata", updateProgress);
  audio.addEventListener("durationchange", updateProgress);
  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("ended", () => {
    setPlaying(false);
    audio.currentTime = 0;
    updateProgress();
  });
  audio.addEventListener("error", () => {
    player.classList.add("is-broken");
    setPlaying(false);
    time.textContent = "Не удалось воспроизвести";
  });

  track.addEventListener("click", (event) => {
    const rect = track.getBoundingClientRect();
    if (!rect.width) return;
    seekTo((event.clientX - rect.left) / rect.width);
  });
  track.addEventListener("keydown", (event) => {
    const handled = ["ArrowLeft", "ArrowRight", "Home", "End", " ", "Enter"].includes(event.key);
    if (handled) event.stopPropagation();
    const step = event.shiftKey ? 15 : 5;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      audio.currentTime = Math.min(totalSeconds, Math.max(0,
        (audio.currentTime || 0) + (event.key === "ArrowRight" ? step : -step)));
      updateProgress();
    } else if (event.key === "Home") {
      event.preventDefault();
      audio.currentTime = 0;
      updateProgress();
    } else if (event.key === "End") {
      event.preventDefault();
      audio.currentTime = Math.max(0, totalSeconds - 0.05);
      updateProgress();
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      togglePlay();
    }
  });
  speed.addEventListener("click", () => {
    const rates = [1, 1.5, 2];
    const current = rates.findIndex((rate) => Math.abs(rate - audio.playbackRate) < 0.01);
    const next = rates[(current + 1) % rates.length] || 1;
    audio.playbackRate = next;
    speed.textContent = `${next}×`;
    speed.classList.toggle("is-active", next !== 1);
    speed.setAttribute("aria-label", `Скорость ${next}×`);
  });

  const session = {
    entry,
    media: item,
    element: audio,
    title: miniTitleFor(entry),
    miniEnabled: !options.large,
    play: togglePlay,
    pause: () => audio.pause(),
    stop: api.stop,
    isPlaying: () => !audio.paused,
    setRate: (rate) => {
      audio.playbackRate = rate;
      speed.textContent = `${rate}×`;
      speed.classList.toggle("is-active", rate !== 1);
      speed.setAttribute("aria-label", `Скорость ${rate}×`);
    }
  };
  if (!options.large) mediaSessionByMedia.set(item, session);
  audio.addEventListener("timeupdate", () => {
    if (miniSession === session) syncMiniPlayer();
  });
  audio.addEventListener("ratechange", () => {
    if (miniSession === session) syncMiniPlayer();
  });

  updateProgress();
  return player;
}

function buildRoundPlayer(entry, item, options = {}) {
  const source = getMediaSource(item);
  const player = document.createElement("div");
  player.className = `round-player${options.large ? " is-large" : ""}`;
  player.setAttribute("role", "group");
  player.setAttribute("aria-label", "Видео-кружок. Перемотка — перетаскивание по кольцу");

  const video = document.createElement("video");
  video.className = "round-video";
  video.src = source;
  video.preload = "metadata";
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  applyStoredVolume(video, "inline");
  const poster = getMediaThumbSource(item);
  if (poster) video.poster = poster;

  const ring = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  ring.setAttribute("class", "round-ring");
  ring.setAttribute("viewBox", "0 0 100 100");
  ring.setAttribute("aria-hidden", "true");
  const trackCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  trackCircle.setAttribute("cx", "50");
  trackCircle.setAttribute("cy", "50");
  trackCircle.setAttribute("r", "47");
  trackCircle.setAttribute("class", "round-ring-track");
  const progressCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  progressCircle.setAttribute("cx", "50");
  progressCircle.setAttribute("cy", "50");
  progressCircle.setAttribute("r", "47");
  progressCircle.setAttribute("class", "round-ring-progress");
  progressCircle.setAttribute("stroke-dasharray", "295.31");
  progressCircle.setAttribute("stroke-dashoffset", "295.31");
  ring.append(trackCircle, progressCircle);

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "round-toggle";
  toggle.setAttribute("aria-label", "Воспроизвести видео-кружок");
  const toggleIcon = makeIcon("play");
  toggle.append(toggleIcon);

  const time = document.createElement("span");
  time.className = "round-time";
  time.textContent = item.duration || "";

  player.append(video, ring, toggle, time);

  let totalSeconds = durationToSeconds(item.duration);
  let playing = false;
  let seeking = false;
  let suppressClick = false;

  const api = {
    stop() {
      video.pause();
      video.currentTime = 0;
      updateProgress();
    }
  };

  function updateProgress() {
    const current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
    if (Number.isFinite(video.duration) && video.duration > 0) totalSeconds = video.duration;
    const ratio = totalSeconds > 0 ? Math.min(1, Math.max(0, current / totalSeconds)) : 0;
    progressCircle.setAttribute("stroke-dashoffset", String(295.31 * (1 - ratio)));
    time.textContent = playing && totalSeconds > 0
      ? `-${formatPlaybackTime(Math.max(0, totalSeconds - current))}`
      : formatPlaybackTime(totalSeconds);
  }

  function setPlaying(next) {
    playing = next;
    toggleIcon.innerHTML = icons[next ? "pause" : "play"];
    toggle.setAttribute("aria-label", next ? "Пауза видео-кружка" : "Воспроизвести видео-кружок");
    player.classList.toggle("is-playing", next);
    if (next) showMiniPlayer(session);
    else if (miniSession === session) syncMiniPlayer();
    updateProgress();
  }

  function togglePlay() {
    if (playing) {
      video.pause();
      setPlaying(false);
      return;
    }
    stopActiveRound(api);
    stopActiveVoice();
    activeRoundPlayer = api;
    player.classList.remove("is-broken");
    video.play().then(() => setPlaying(true)).catch(() => {
      player.classList.add("is-broken");
      setPlaying(false);
    });
  }

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    togglePlay();
  });
  video.addEventListener("click", () => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    togglePlay();
  });
  video.addEventListener("play", () => setPlaying(true));
  video.addEventListener("pause", () => setPlaying(false));
  video.addEventListener("timeupdate", updateProgress);
  video.addEventListener("loadedmetadata", updateProgress);
  video.addEventListener("durationchange", updateProgress);
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    setPlaying(false);
    updateProgress();
  });
  video.addEventListener("error", () => {
    player.classList.add("is-broken");
    setPlaying(false);
    time.textContent = "Ошибка";
  });

  function seekFromPointer(event) {
    if (!totalSeconds) return;
    const rect = player.getBoundingClientRect();
    const radius = rect.width / 2;
    if (!radius) return;
    const dx = event.clientX - rect.left - radius;
    const dy = event.clientY - rect.top - rect.height / 2;
    const angle = Math.atan2(dy, dx) + Math.PI / 2;
    const ratio = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2);
    video.currentTime = Math.min(totalSeconds - 0.02, Math.max(0, ratio * totalSeconds));
    updateProgress();
  }

  player.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    if (event.target.closest(".volume-control") || event.target.closest(".round-toggle")) return;
    const rect = player.getBoundingClientRect();
    const radius = rect.width / 2;
    if (!radius) return;
    const dx = event.clientX - rect.left - radius;
    const dy = event.clientY - rect.top - rect.height / 2;
    const distance = Math.hypot(dx, dy) / radius;
    if (distance < 0.72) return;
    seeking = true;
    suppressClick = true;
    player.classList.add("is-seeking");
    try {
      player.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic or already-released pointers cannot be captured.
    }
    seekFromPointer(event);
    event.preventDefault();
  });
  player.addEventListener("pointermove", (event) => {
    if (!seeking) return;
    seekFromPointer(event);
    event.preventDefault();
  });
  const stopSeeking = () => {
    if (!seeking) return;
    seeking = false;
    player.classList.remove("is-seeking");
    setTimeout(() => { suppressClick = false; }, 80);
  };
  player.addEventListener("pointerup", stopSeeking);
  player.addEventListener("pointercancel", stopSeeking);
  player.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (!totalSeconds) return;
    event.preventDefault();
    event.stopPropagation();
    video.currentTime = Math.min(totalSeconds - 0.02, Math.max(0,
      video.currentTime + (event.key === "ArrowRight" ? 5 : -5)));
    updateProgress();
  });

  video.addEventListener("dblclick", (event) => {
    event.stopPropagation();
    openViewerForEntry(entry);
  });

  const session = {
    entry,
    media: item,
    element: video,
    title: miniTitleFor(entry),
    miniEnabled: !options.large,
    play: togglePlay,
    pause: () => video.pause(),
    stop: api.stop,
    isPlaying: () => !video.paused,
    setRate: (rate) => { video.playbackRate = rate; }
  };
  if (!options.large) mediaSessionByMedia.set(item, session);
  video.addEventListener("timeupdate", () => {
    if (miniSession === session) syncMiniPlayer();
  });
  video.addEventListener("ratechange", () => {
    if (miniSession === session) syncMiniPlayer();
  });

  updateProgress();
  return player;
}

function makeRoundThumb(entry, item) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "message-round-thumb";
  button.title = "Открыть видео-кружок";
  button.setAttribute("aria-label", `Открыть видео-кружок: ${item.label || getBaseName(item.path)}`);
  const poster = getMediaThumbSource(item);
  if (poster) {
    const image = document.createElement("img");
    image.className = "message-round-thumb-poster";
    image.src = poster;
    image.alt = item.label || "Видео-кружок";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      button.classList.add("is-broken");
      image.remove();
    }, { once: true });
    button.append(image);
  } else {
    const placeholder = document.createElement("span");
    placeholder.className = "message-round-thumb-placeholder";
    placeholder.append(makeIcon("video"));
    button.append(placeholder);
  }
  const overlay = document.createElement("span");
  overlay.className = "message-video-play";
  overlay.setAttribute("aria-hidden", "true");
  button.append(overlay);
  if (item.duration) {
    const duration = document.createElement("span");
    duration.className = "message-round-thumb-duration";
    duration.textContent = item.duration;
    button.append(duration);
  }
  button.addEventListener("click", () => openViewerForEntry(entry));
  return button;
}

function addMediaItem(container, item, chat, message, messageIndex, options = {}) {
  const source = getMediaSource(item);
  const exists = Boolean(item.exists && source);
  if (!exists) {
    const missing = document.createElement("div");
    missing.className = "media-missing";
    const icon = document.createElement("span");
    icon.className = "media-missing-icon";
    icon.append(makeIcon(mediaIconName(item.kind)));
    const copy = document.createElement("span");
    copy.className = "media-missing-copy";
    const title = document.createElement("strong");
    title.textContent = item.label || getBaseName(item.path) || "Вложение";
    const detail = document.createElement("span");
    detail.textContent = "Файл отсутствует в экспорте";
    copy.append(title, detail);
    missing.append(icon, copy);
    container.append(missing);
    return;
  }

  const entry = { kind: "media", media: item, chat, message, messageIndex };
  if (isVideoAttachment(item) && item.round) {
    if (options.compact) container.append(makeRoundThumb(entry, item));
    else container.append(buildRoundPlayer(entry, item));
    return;
  }
  if (isVoiceAttachment(item)) {
    container.append(buildVoicePlayer(entry, item));
    return;
  }
  if (isStickerAttachment(item)) {
    const format = stickerFormat(item);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "message-sticker";
    button.title = "Открыть стикер";
    button.setAttribute("aria-label", item.label || "Стикер");
    if (format === "image") {
      const image = document.createElement("img");
      image.className = "message-sticker-media";
      image.src = source;
      image.alt = item.label || "Стикер";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => button.classList.add("is-broken"));
      button.append(image);
    } else if (format === "video") {
      const sticker = document.createElement("video");
      sticker.className = "message-sticker-media";
      sticker.src = source;
      sticker.autoplay = true;
      sticker.loop = true;
      sticker.muted = true;
      sticker.playsInline = true;
      sticker.setAttribute("playsinline", "");
      sticker.addEventListener("error", () => button.classList.add("is-broken"));
      button.append(sticker);
    } else if (format === "tgs") {
      button.classList.add("is-tgs");
      attachTgsSticker(button, source, "message-sticker-media tgs-sticker");
    } else {
      const fallback = document.createElement("span");
      fallback.className = "message-sticker-unsupported";
      fallback.append(makeIcon("image"));
      const text = document.createElement("span");
      text.textContent = "Анимированный стикер";
      fallback.append(text);
      button.append(fallback);
      button.classList.add("is-unsupported");
    }
    button.addEventListener("click", () => openViewerForEntry(entry));
    container.append(button);
    return;
  }
  if (isImageAttachment(item)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "message-media-open";
    button.title = "Открыть вложение";
    const image = document.createElement("img");
    image.className = "message-media-image";
    image.src = source;
    image.alt = item.label || "Изображение из архива";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      button.classList.add("is-broken");
      image.removeAttribute("src");
      image.alt = "Файл повреждён или недоступен";
      button.title = "Файл повреждён или недоступен";
    });
    button.append(image);
    button.addEventListener("click", () => openViewerForEntry(entry));
    container.append(button);
    return;
  }
  if (isVideoAttachment(item)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "message-video";
    button.title = "Открыть видео";
    button.setAttribute("aria-label", `Открыть видео: ${item.label || getBaseName(item.path)}`);
    const poster = getMediaThumbSource(item);
    if (poster) {
      const image = document.createElement("img");
      image.className = "message-video-poster";
      image.src = poster;
      image.alt = item.label || "Видео";
      image.loading = "lazy";
      button.append(image);
    } else {
      const placeholder = document.createElement("span");
      placeholder.className = "message-video-placeholder";
      placeholder.append(makeIcon("video"));
      button.append(placeholder);
    }
    const overlay = document.createElement("span");
    overlay.className = "message-video-play";
    overlay.setAttribute("aria-hidden", "true");
    button.append(overlay);
    if (item.duration) {
      const duration = document.createElement("span");
      duration.className = "message-video-duration";
      duration.textContent = item.duration;
      button.append(duration);
    }
    button.addEventListener("click", () => openViewerForEntry(entry));
    container.append(button);
    return;
  }
  if (isAudioAttachment(item)) {
    const wrapper = document.createElement("div");
    wrapper.className = "message-media-player message-media-audio";
    const player = document.createElement("audio");
    player.controls = true;
    player.preload = "none";
    player.src = source;
    applyStoredVolume(player, "audio");
    player.addEventListener("error", () => {
      wrapper.classList.add("is-broken");
      player.removeAttribute("src");
    }, { once: true });
    wrapper.append(player);
    container.append(wrapper);
    return;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "media-file";
  const icon = document.createElement("span");
  icon.className = "media-file-icon";
  icon.append(makeIcon("file"));
  const copy = document.createElement("span");
  copy.className = "media-file-copy";
  const title = document.createElement("strong");
  title.textContent = item.label || getBaseName(item.path);
  const detail = document.createElement("span");
  detail.textContent = humanFileSize(item.size) || "Файл";
  copy.append(title, detail);
  button.append(icon, copy);
  button.addEventListener("click", () => openViewerForEntry(entry));
  container.append(button);
}

function makeMessageRow(message, index, previousSender, chat) {
  if (message.service) {
    const row = document.createElement("div");
    row.className = "service-row";
    row.dataset.index = String(index);
    if (message.id) row.dataset.messageId = message.id;
    if (index === state.jumpMessageIndex || (message.id && message.id === state.jumpMessageId)) {
      row.classList.add("jump-highlight");
    }
    const text = document.createElement("span");
    appendHighlightedText(text, message.text || "Событие чата");
    row.append(text);
    if (message.timeLabel) {
      const time = document.createElement("span");
      time.className = "service-time";
      time.textContent = message.timeLabel;
      row.append(time);
    }
    return { row, sender: previousSender };
  }

  const row = document.createElement("article");
  row.className = "message-row";
  if (message.outgoing) row.classList.add("is-outgoing");
  const visualKinds = new Set(["photo", "image", "video", "gif", "sticker"]);
  const visualOnly = message.media.length > 0
    && message.media.every((item) => visualKinds.has(item.kind))
    && !message.text
    && !message.reply
    && !message.forwarded
    && !message.links.length;
  if (visualOnly) {
    row.classList.add("is-visual-only");
    if (message.media.length === 1 && message.media[0].round) row.classList.add("is-round-message");
  }
  row.dataset.index = String(index);
  row.dataset.messageId = message.id || `message-index-${index}`;
  if ((message.id && message.id === state.jumpMessageId) || index === state.jumpMessageIndex) row.classList.add("jump-highlight");
  const isSameSender = Boolean(message.sender && message.sender === previousSender);
  if (isSameSender) row.classList.add("is-same-sender");

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  if (message.sender) {
    const sender = document.createElement("div");
    sender.className = "message-sender";
    sender.textContent = message.sender;
    sender.style.setProperty("--sender-color", avatarColor(message.sender));
    bubble.append(sender);
  }

  if (message.reply) {
    const reply = document.createElement(message.replyToId ? "button" : "div");
    if (message.replyToId) {
      reply.type = "button";
      reply.addEventListener("click", () => {
        const targetIndex = findMessageIndexById(chat, message.replyToId);
        if (targetIndex < 0) {
          showToast("Исходное сообщение не найдено в загруженных частях экспорта.");
          return;
        }
        selectChat(chat.key, chat.messages[targetIndex].id, targetIndex);
      });
    }
    reply.className = "message-reply";
    appendHighlightedText(reply, message.reply);
    bubble.append(reply);
  }

  if (message.forwarded) {
    const forwarded = document.createElement("div");
    forwarded.className = "message-forwarded";
    forwarded.textContent = `Переслано: ${message.forwarded}`;
    bubble.append(forwarded);
  }

  if (message.media.length) {
    const mediaList = document.createElement("div");
    mediaList.className = "message-media-list";
    const visualMedia = message.media.filter(isVisualMediaItem);
    const otherMedia = message.media.filter((item) => !isVisualMediaItem(item));
    if (visualMedia.length >= 2) {
      mediaList.classList.add("has-grid");
      const grid = document.createElement("div");
      grid.className = `message-media-grid ${visualMedia.length >= 7 ? "count-many" : `count-${visualMedia.length}`}`;
      for (const media of visualMedia) {
        addMediaItem(grid, media, chat, message, index, { compact: true });
      }
      if (visualMedia.length > 9) {
        const more = document.createElement("button");
        more.type = "button";
        more.className = "message-media-more";
        more.textContent = `+${visualMedia.length - 9}`;
        more.setAttribute("aria-label", `Показать все ${visualMedia.length} медиа`);
        more.addEventListener("click", () => {
          grid.classList.add("is-expanded");
          more.remove();
        });
        grid.append(more);
      }
      mediaList.append(grid);
    } else {
      for (const media of visualMedia) addMediaItem(mediaList, media, chat, message, index);
    }
    for (const media of otherMedia) addMediaItem(mediaList, media, chat, message, index);
    bubble.append(mediaList);
  }

  if (message.richNodes?.length || message.text) {
    const text = document.createElement("div");
    text.className = "message-text";
    if (message.richNodes?.length) appendRichNodes(text, message.richNodes);
    else appendHighlightedText(text, message.text);
    bubble.append(text);
  }

  if (message.links.length) {
    const linkList = document.createElement("div");
    linkList.className = "message-link-list";
    for (const linkInfo of message.links) {
      const link = document.createElement("button");
      link.type = "button";
      link.className = "message-link-chip";
      link.title = "Скопировать ссылку; внешние страницы не открываются";
      link.append(makeIcon("link"));
      const label = document.createElement("span");
      label.textContent = linkInfo.text || linkInfo.url;
      link.append(label);
      link.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(linkInfo.url);
          showToast("Ссылка скопирована. Внешние страницы не открываются в архиве.");
        } catch {
          showToast("Не удалось скопировать ссылку.", "error");
        }
      });
      linkList.append(link);
    }
    bubble.append(linkList);
  }

  if (message.reactions.length) {
    const reactions = document.createElement("div");
    reactions.className = "message-reactions";
    reactions.setAttribute("aria-label", "Реакции на сообщение");
    for (const reaction of message.reactions) {
      const chip = document.createElement("span");
      chip.className = "message-reaction";
      if (reaction.active) chip.classList.add("is-active");
      if (reaction.paid) chip.classList.add("is-paid");
      const emoji = document.createElement("span");
      emoji.className = "message-reaction-emoji";
      emoji.textContent = reaction.emoji;
      chip.append(emoji);
      if (reaction.count && reaction.count !== "1") {
        const count = document.createElement("span");
        count.className = "message-reaction-count";
        count.textContent = reaction.count;
        chip.append(count);
      }
      chip.title = reaction.count ? `${reaction.emoji} ${reaction.count}` : reaction.emoji;
      reactions.append(chip);
    }
    bubble.append(reactions);
  }

  if (!message.text && !message.media.length && !message.links.length && !message.forwarded && !message.reply && !message.reactions.length) {
    const text = document.createElement("div");
    text.className = "message-text";
    text.textContent = "Сообщение без текста";
    bubble.append(text);
  }

  const meta = document.createElement("div");
  meta.className = "message-meta";
  const time = document.createElement(message.date ? "button" : "span");
  time.className = "message-time";
  time.textContent = message.timeLabel || "";
  if (message.date) {
    time.type = "button";
    time.title = "Открыть календарь";
    time.setAttribute("aria-label", `${message.timeLabel || "Время сообщения"}. Открыть календарь`);
    time.addEventListener("click", (event) => {
      event.stopPropagation();
      openDateJump(time, dateToIso(message.date));
    });
  }
  meta.append(time);
  const bookmarkButton = document.createElement("button");
  bookmarkButton.type = "button";
  bookmarkButton.className = "message-action message-bookmark";
  bookmarkButton.classList.toggle("is-bookmarked", Boolean(message.bookmarked));
  bookmarkButton.title = message.bookmarked ? "Убрать из закладок" : "Добавить в закладки";
  bookmarkButton.setAttribute("aria-label", bookmarkButton.title);
  bookmarkButton.append(makeIcon("star"));
  bookmarkButton.addEventListener("click", () => {
    const marked = toggleBookmark(chat, message, index);
    bookmarkButton.classList.toggle("is-bookmarked", marked);
    bookmarkButton.title = marked ? "Убрать из закладок" : "Добавить в закладки";
    bookmarkButton.setAttribute("aria-label", bookmarkButton.title);
    if (typeof translateUi === "function") translateUi(bookmarkButton);
    showToast(marked ? "Сообщение добавлено в закладки." : "Сообщение удалено из закладок.");
  });
  meta.append(bookmarkButton);
  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.className = "message-action";
  copyButton.title = "Скопировать текст";
  copyButton.setAttribute("aria-label", "Скопировать текст сообщения");
  copyButton.append(makeIcon("copy"));
  copyButton.addEventListener("click", async () => {
    const content = [message.text, message.forwarded, ...message.media.map((item) => item.label), ...message.links.map((item) => item.url)]
      .filter(Boolean)
      .join("\n");
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      showToast("Текст сообщения скопирован");
    } catch {
      showToast("Не удалось скопировать: проверьте разрешение буфера обмена", "error");
    }
  });
  meta.append(copyButton);
  bubble.append(meta);
  row.append(bubble);
  return { row, sender: message.sender || "" };
}

function scrollTargetIntoView(target) {
  if (!target) return;
  const scroller = elements.messageScroller;
  const targetRect = target.getBoundingClientRect();
  const scrollerRect = scroller.getBoundingClientRect();
  const offset = targetRect.top - scrollerRect.top + scroller.scrollTop;
  const centered = offset - Math.max(10, (scroller.clientHeight - targetRect.height) / 2);
  scroller.scrollTop = Math.max(0, centered);
}

/* --- Scroll anchoring -------------------------------------------------
   Auto-loading must never fight with programmatic jumps. The jump holds
   an anchor element centred while images and thumbs finish loading. */

let jumpScrollToken = 0;
let jumpResizeObserver = null;
let jumpSuppressLoadUntil = 0;
let scrollLoadLock = 0;

function cancelJumpScroll() {
  jumpScrollToken += 1;
  jumpSuppressLoadUntil = 0;
  jumpResizeObserver?.disconnect();
  jumpResizeObserver = null;
}

function scrollToMessageStable(target) {
  if (!target) return;
  const token = ++jumpScrollToken;
  jumpSuppressLoadUntil = performance.now() + 1600;
  jumpResizeObserver?.disconnect();
  const adjust = () => {
    if (token !== jumpScrollToken || !target.isConnected) return;
    scrollTargetIntoView(target);
  };
  if (typeof ResizeObserver !== "undefined") {
    jumpResizeObserver = new ResizeObserver(adjust);
    jumpResizeObserver.observe(elements.messageStack);
  }
  adjust();
  for (const delay of [40, 120, 300, 700, 1200]) {
    setTimeout(adjust, delay);
  }
  setTimeout(() => {
    if (token !== jumpScrollToken) return;
    jumpResizeObserver?.disconnect();
    jumpResizeObserver = null;
  }, 2600);
}

function captureScrollAnchor() {
  const scroller = elements.messageScroller;
  const top = scroller.getBoundingClientRect().top;
  for (const node of elements.messageStack.children) {
    const index = node.dataset?.index;
    if (index === undefined) continue;
    const rect = node.getBoundingClientRect();
    if (rect.bottom > top + 1) return { index: Number(index), delta: rect.top - top };
  }
  return null;
}

function restoreScrollAnchor(anchor) {
  if (!anchor) return;
  const scroller = elements.messageScroller;
  const node = elements.messageStack.querySelector(`[data-index="${anchor.index}"]`);
  if (!node) return;
  const delta = node.getBoundingClientRect().top - scroller.getBoundingClientRect().top - anchor.delta;
  if (Math.abs(delta) > 1) scroller.scrollTop += delta;
}

elements.messageScroller.addEventListener("wheel", cancelJumpScroll, { passive: true });
elements.messageScroller.addEventListener("pointerdown", cancelJumpScroll, { passive: true });
elements.messageScroller.addEventListener("touchstart", cancelJumpScroll, { passive: true });
elements.messageScroller.addEventListener("keydown", cancelJumpScroll);

function threadContentBottom() {
  const scroller = elements.messageScroller;
  const bottomSpacer = elements.messageStack.querySelector(":scope > .thread-spacer.is-bottom");
  if (!bottomSpacer) return scroller.scrollHeight;
  return bottomSpacer.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
}

function scrollToThreadContentBottom() {
  const scroller = elements.messageScroller;
  scroller.scrollTop = Math.max(0, threadContentBottom() - scroller.clientHeight + 30);
}

function renderThread(mode = "bottom", targetMessageId = "", targetIndex = -1) {
  const chat = getActiveChat();
  if (!chat) return;
  if (miniSession && !miniSession.fallback) {
    miniSession.stop();
    hideMiniPlayer();
  }
  mediaSessionByMedia.clear();
  const scroller = elements.messageScroller;
  const stack = elements.messageStack;
  const anchor = (mode === "preserve-top" || mode === "preserve-bottom") ? captureScrollAnchor() : null;
  disposeTgsHosts(true);
  stack.replaceChildren();

  if (!chat.messages.length) {
    const empty = document.createElement("div");
    empty.className = "thread-empty";
    const heading = document.createElement("strong");
    heading.textContent = "В этом чате пока нет сообщений";
    const detail = document.createElement("span");
    detail.textContent = "Проверьте, что выбраны все части HTML-экспорта.";
    empty.append(heading, detail);
    stack.append(empty);
    return;
  }

  const estimate = Math.max(42, state.threadAvgHeight || 92);
  const topSpacer = document.createElement("div");
  topSpacer.className = "thread-spacer is-top";
  topSpacer.style.height = `${Math.round(state.windowStart * estimate)}px`;
  topSpacer.setAttribute("aria-hidden", "true");
  stack.append(topSpacer);

  let lastDayKey = "";
  let previousSender = "";
  const visibleMessages = chat.messages.slice(state.windowStart, state.windowEnd);
  const fragment = document.createDocumentFragment();
  for (let offset = 0; offset < visibleMessages.length; offset += 1) {
    const message = visibleMessages[offset];
    const index = state.windowStart + offset;
    if (message.dateKey && message.dateKey !== lastDayKey) {
      fragment.append(makeDaySeparator(message.dayLabel, message.date));
      lastDayKey = message.dateKey;
    }
    if (index === state.unreadStartIndex) fragment.append(makeUnreadDivider());
    const rendered = makeMessageRow(message, index, previousSender, chat);
    fragment.append(rendered.row);
    previousSender = rendered.sender;
  }
  stack.append(fragment);

  const bottomSpacer = document.createElement("div");
  bottomSpacer.className = "thread-spacer is-bottom";
  bottomSpacer.style.height = `${Math.round((chat.messages.length - state.windowEnd) * estimate)}px`;
  bottomSpacer.setAttribute("aria-hidden", "true");
  stack.append(bottomSpacer);

  requestAnimationFrame(() => {
    const renderedCount = state.windowEnd - state.windowStart;
    const contentHeight = bottomSpacer.getBoundingClientRect().top - topSpacer.getBoundingClientRect().bottom;
    if (renderedCount > 0 && contentHeight > 40) {
      const measured = contentHeight / renderedCount;
      if (measured > 30 && measured < 1200) {
        state.threadAvgHeight = state.threadAvgHeight
          ? state.threadAvgHeight * 0.72 + measured * 0.28
          : measured;
      }
    }
  });

  if (mode === "preserve-top" || mode === "preserve-bottom") {
    restoreScrollAnchor(anchor);
    if (mode === "preserve-bottom" && (!anchor || anchor.index >= state.windowEnd - 1)) {
      scrollToThreadContentBottom();
    }
    requestAnimationFrame(() => {
      restoreScrollAnchor(anchor);
      if (mode === "preserve-bottom" && (!anchor || anchor.index >= state.windowEnd - 1)) {
        scrollToThreadContentBottom();
      }
    });
  } else if (mode === "restore" && targetIndex >= 0) {
    const target = stack.querySelector(`[data-index="${targetIndex}"]`);
    const alignToTop = () => {
      if (!target || !target.isConnected) return;
      const delta = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 8;
      if (Math.abs(delta) > 1) scroller.scrollTop += delta;
    };
    alignToTop();
    requestAnimationFrame(() => {
      alignToTop();
      requestAnimationFrame(alignToTop);
    });
  } else if (mode === "target" && targetIndex >= 0) {
    const target = stack.querySelector(`[data-index="${targetIndex}"]`);
    scrollTargetIntoView(target);
    scrollToMessageStable(target);
  } else if (mode === "target" && targetMessageId) {
    const target = Array.from(stack.querySelectorAll("[data-message-id]"))
      .find((node) => node.dataset.messageId === targetMessageId);
    scrollTargetIntoView(target);
    scrollToMessageStable(target);
  } else if (mode === "top") {
    scroller.scrollTop = 0;
  } else {
    scrollToThreadContentBottom();
    requestAnimationFrame(scrollToThreadContentBottom);
  }
  requestAnimationFrame(updateScrollBottomButton);
}

function renderHighlightedSnippet(text, query) {
  const fragment = document.createDocumentFragment();
  const normalizedText = String(text || "");
  const lowerText = normalizedText.toLocaleLowerCase("ru-RU");
  const lowerQuery = query.toLocaleLowerCase("ru-RU");
  const matchIndex = lowerText.indexOf(lowerQuery);
  if (matchIndex < 0 || !query) {
    fragment.append(document.createTextNode(normalizedText.slice(0, 180)));
    if (normalizedText.length > 180) fragment.append(document.createTextNode("…"));
    return fragment;
  }
  const start = Math.max(0, matchIndex - 65);
  const end = Math.min(normalizedText.length, matchIndex + query.length + 100);
  if (start > 0) fragment.append(document.createTextNode("…"));
  fragment.append(document.createTextNode(normalizedText.slice(start, matchIndex)));
  const mark = document.createElement("mark");
  mark.textContent = normalizedText.slice(matchIndex, matchIndex + query.length);
  fragment.append(mark);
  fragment.append(document.createTextNode(normalizedText.slice(matchIndex + query.length, end)));
  if (end < normalizedText.length) fragment.append(document.createTextNode("…"));
  return fragment;
}

function searchDateRange(value) {
  const input = String(value || "").trim();
  let match = input.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match) {
    const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
    const start = new Date(year, month - 1, day);
    if (start.getFullYear() !== year || start.getMonth() !== month - 1 || start.getDate() !== day) return null;
    return { from: start.getTime(), to: new Date(year, month - 1, day, 23, 59, 59, 999).getTime() };
  }
  match = input.match(/^(\d{4})-(\d{1,2})$/);
  if (match) {
    const [year, month] = [Number(match[1]), Number(match[2])];
    if (month < 1 || month > 12) return null;
    return { from: new Date(year, month - 1, 1).getTime(), to: new Date(year, month, 0, 23, 59, 59, 999).getTime() };
  }
  match = input.match(/^(\d{4})$/);
  if (match) {
    const year = Number(match[1]);
    return { from: new Date(year, 0, 1).getTime(), to: new Date(year, 11, 31, 23, 59, 59, 999).getTime() };
  }
  match = input.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (match) {
    const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])];
    const start = new Date(year, month - 1, day);
    if (start.getFullYear() !== year || start.getMonth() !== month - 1 || start.getDate() !== day) return null;
    return { from: start.getTime(), to: new Date(year, month - 1, day, 23, 59, 59, 999).getTime() };
  }
  return null;
}

const SEARCH_TYPE_ALIASES = {
  photo: "photo", фото: "photo", image: "photo", images: "photo",
  video: "video", видео: "video",
  audio: "audio", аудио: "audio",
  voice: "voice", голосовое: "voice", голосовые: "voice",
  file: "file", файл: "file", файлы: "file", document: "file",
  link: "link", ссылка: "link", ссылки: "link",
  gif: "gif", гиф: "gif", sticker: "gif", стикер: "gif", стикеры: "gif"
};

function parseSearchQuery(value) {
  const parsed = { raw: String(value || "").trim(), text: "", textParts: [], sender: "", from: null, to: null, types: [] };
  if (!parsed.raw) return parsed;
  const pattern = /([^\s:"]+):(?:"([^"]*)"|(\S+))|"([^"]*)"|(\S+)/gu;
  for (const match of parsed.raw.matchAll(pattern)) {
    const key = match[1] ? match[1].toLocaleLowerCase("ru-RU") : "";
    const rawValue = String(match[2] ?? match[3] ?? "").trim();
    const phrase = String(match[4] ?? "").trim();
    const word = String(match[5] ?? "").trim();
    if (key) {
      if (key === "from" || key === "от") {
        if (rawValue) parsed.sender = rawValue.toLocaleLowerCase("ru-RU");
        continue;
      }
      if (key === "date" || key === "дата") {
        const range = searchDateRange(rawValue);
        if (range) {
          parsed.from = parsed.from === null ? range.from : Math.max(parsed.from, range.from);
          parsed.to = parsed.to === null ? range.to : Math.min(parsed.to, range.to);
          continue;
        }
      }
      if (key === "has" || key === "есть" || key === "type" || key === "тип") {
        const type = SEARCH_TYPE_ALIASES[rawValue.toLocaleLowerCase("ru-RU")];
        if (type) {
          if (!parsed.types.includes(type)) parsed.types.push(type);
          continue;
        }
      }
      parsed.textParts.push(`${key}:${rawValue}`.toLocaleLowerCase("ru-RU"));
      continue;
    }
    const part = (phrase || word).toLocaleLowerCase("ru-RU");
    if (part) parsed.textParts.push(part);
  }
  parsed.text = parsed.textParts.join(" ");
  return parsed;
}

function countOccurrences(haystack, needle) {
  if (!haystack || !needle) return 0;
  let count = 0;
  let position = 0;
  while ((position = haystack.indexOf(needle, position)) !== -1) {
    count += 1;
    position += needle.length;
  }
  return count;
}

function searchMatchScore(message, parsed) {
  let score = 0;
  const lower = message.searchTextLower || "";
  for (const part of parsed.textParts) {
    if (message.textLower?.includes(part)) score += 40;
    score += Math.min(countOccurrences(lower, part), 12) * 4;
  }
  if (parsed.sender && message.senderLower?.includes(parsed.sender)) score += 24;
  if (parsed.types.length) score += parsed.types.length * 6;
  return score;
}

const SEARCH_INDEX_MIN_MESSAGES = 3000;

function requestSearchIdle(callback) {
  if (document.hidden || typeof window.requestIdleCallback !== "function") {
    return window.setTimeout(() => callback({ timeRemaining: () => 8 }), 16);
  }
  return window.requestIdleCallback(callback, { timeout: 800 });
}

function scheduleSearchIndex(chat) {
  if (!chat || chat.messages.length < SEARCH_INDEX_MIN_MESSAGES || chat.searchIndexStatus !== "idle") return;
  chat.searchIndexStatus = "building";
  const postings = new Map();
  let messageIndex = 0;
  const step = (deadline) => {
    if (!state.chats.includes(chat)) {
      chat.searchIndexStatus = "cancelled";
      return;
    }
    const started = performance.now();
    while (messageIndex < chat.messages.length) {
      const lower = chat.messages[messageIndex].searchTextLower || "";
      const seen = new Set();
      for (const word of lower.split(/[^\p{L}\p{N}]+/u)) {
        if (word.length < 3) continue;
        for (let offset = 0; offset <= word.length - 3; offset += 1) {
          const gram = word.slice(offset, offset + 3);
          if (seen.has(gram)) continue;
          seen.add(gram);
          let list = postings.get(gram);
          if (!list) postings.set(gram, list = []);
          list.push(messageIndex);
        }
      }
      messageIndex += 1;
      if (performance.now() - started > 10 || (deadline?.timeRemaining?.() ?? 8) < 1) break;
    }
    if (messageIndex < chat.messages.length) {
      requestSearchIdle(step);
    } else {
      chat.searchIndex = postings;
      chat.searchIndexReady = true;
      chat.searchIndexStatus = "ready";
    }
  };
  requestSearchIdle(step);
}

function searchCandidateIndices(chat, parsed) {
  if (!chat.searchIndexReady || !parsed.textParts.length) return null;
  let best = null;
  for (const part of parsed.textParts) {
    const tokens = part.match(/[\p{L}\p{N}]{3,}/gu);
    if (!tokens?.length) return null;
    const list = chat.searchIndex.get(tokens[0].slice(0, 3));
    if (!list?.length) return [];
    if (!best || list.length < best.length) best = list;
  }
  return best;
}

function renderSearchResults(query) {
  elements.searchResults.replaceChildren();
  const trimmedQuery = query.trim();
  const parsed = parseSearchQuery(trimmedQuery);
  state.searchQuery = parsed.text;
  const senderFilter = elements.searchSender.value;
  let from = dateFieldTimestamp(elements.searchDateFrom);
  let to = dateFieldTimestamp(elements.searchDateTo, true);
  if (parsed.from !== null) from = from === null ? parsed.from : Math.max(from, parsed.from);
  if (parsed.to !== null) to = to === null ? parsed.to : Math.min(to, parsed.to);
  const attachmentType = elements.searchAttachmentType.value;
  const mediaOnly = elements.searchMediaOnly.checked;
  const bookmarksOnly = elements.searchBookmarks.checked;
  const hasFilters = Boolean(senderFilter)
    || from !== null
    || to !== null
    || Boolean(attachmentType)
    || mediaOnly
    || bookmarksOnly
    || Boolean(parsed.sender)
    || parsed.types.length > 0;
  if (!parsed.textParts.length && !hasFilters) {
    elements.searchHeading.textContent = "Найдите нужное сообщение";
    elements.searchTotal.textContent = "";
    state.searchMatches = [];
    state.searchResultIndex = -1;
    updateSearchCounter();
    elements.searchResults.append(makeEmptySearch("search", "Поиск по переписке", "Введите слово или фразу или выберите дату, отправителя либо тип вложения. Можно писать от:Анна, дата:2024-05, есть:фото."));
    return;
  }

  const matches = [];
  const searchChats = elements.searchScope.value === "all" ? state.chats : [getActiveChat()].filter(Boolean);

  for (const chat of searchChats) {
    const candidates = searchCandidateIndices(chat, parsed);
    const total = candidates ? candidates.length : chat.messages.length;
    for (let position = 0; position < total; position += 1) {
      const index = candidates ? candidates[position] : position;
      const message = chat.messages[index];
      if (!message) continue;
      const lower = message.searchTextLower || "";
      if (parsed.textParts.length && !parsed.textParts.every((part) => lower.includes(part))) continue;
      if (parsed.sender && !(message.senderLower || "").includes(parsed.sender)) continue;
      if (senderFilter && message.sender !== senderFilter) continue;
      if (from !== null && (!message.date || message.date.getTime() < from)) continue;
      if (to !== null && (!message.date || message.date.getTime() > to)) continue;
      const hasMedia = message.media.length > 0 || message.links.length > 0;
      if (mediaOnly && !hasMedia) continue;
      if (bookmarksOnly && !message.bookmarked) continue;
      if (attachmentType && !messageHasAttachmentType(message, attachmentType)) continue;
      if (parsed.types.length && !parsed.types.every((type) => messageHasAttachmentType(message, type))) continue;
      matches.push({ chat, message, index, score: searchMatchScore(message, parsed) });
    }
  }
  const sortMode = elements.searchSort?.value || "relevance";
  const byDate = (a, b) => {
    const dateA = a.message.date ? a.message.date.getTime() : a.index;
    const dateB = b.message.date ? b.message.date.getTime() : b.index;
    return dateB - dateA || a.message.pagePath?.localeCompare(b.message.pagePath || "") || a.index - b.index;
  };
  if (sortMode === "relevance" && parsed.textParts.length) {
    matches.sort((a, b) => b.score - a.score || byDate(a, b));
  } else {
    matches.sort(byDate);
  }

  state.searchMatches = matches;
  if (state.searchResultIndex >= matches.length) state.searchResultIndex = -1;
  const count = matches.length;
  elements.searchHeading.textContent = count
    ? `Найдено ${formatCount(count, "сообщение", "сообщения", "сообщений")}`
    : "Ничего не найдено";
  elements.searchTotal.textContent = count
    ? (elements.searchScope.value === "all" ? `во всех чатах · ${state.chats.length} ${pluralize(state.chats.length, "чат", "чатах", "чатах")}` : `в чате «${getActiveChat()?.name || ""}»`)
    : "";
  updateSearchCounter();
  if (!count) {
    elements.searchResults.append(makeEmptySearch("search", "Совпадений нет", "Попробуйте другое слово или проверьте раскладку клавиатуры."));
    return;
  }

  const maxResults = 200;
  const resultsFragment = document.createDocumentFragment();
  for (let resultIndex = 0; resultIndex < Math.min(matches.length, maxResults); resultIndex += 1) {
    const result = matches[resultIndex];
    const button = document.createElement("button");
    button.className = "search-result";
    button.type = "button";
    button.classList.toggle("is-current-result", resultIndex === state.searchResultIndex);
    button.append(makeAvatar(result.chat.name, "", result.chat.avatarPath));

    const main = document.createElement("span");
    main.className = "search-result-main";
    const heading = document.createElement("span");
    heading.className = "search-result-heading";
    const chatName = document.createElement("strong");
    chatName.textContent = result.chat.name;
    heading.append(chatName);
    if (result.message.sender) {
      const sender = document.createElement("span");
      sender.className = "search-sender";
      sender.textContent = `· ${result.message.sender}`;
      heading.append(sender);
    }
    const snippet = document.createElement("span");
    snippet.className = "search-result-snippet";
    snippet.append(renderHighlightedSnippet(getMessagePreview(result.message), parsed.textParts[0] || ""));
    main.append(heading, snippet);

    const date = document.createElement("span");
    date.className = "search-result-date";
    date.textContent = formatSearchDate(result.message);
    button.append(main, date);
    button.addEventListener("click", () => {
      selectSearchResult(resultIndex);
    });
    resultsFragment.append(button);
  }
  elements.searchResults.append(resultsFragment);

  if (count > maxResults) {
    const note = document.createElement("div");
    note.className = "sidebar-no-results";
    note.textContent = `В списке показаны первые ${maxResults} результатов. Переход по стрелкам работает по всем найденным сообщениям.`;
    elements.searchResults.append(note);
  }
}

function messageHasAttachmentType(message, type) {
  if (type === "link") return message.links.length > 0;
  if (type === "voice") return message.media.some((item) => item.voice);
  const types = message.media.map((item) => item.kind);
  if (type === "photo") return types.some((kind) => kind === "photo" || kind === "image");
  if (type === "video") return message.media.some((item) => item.kind === "video");
  if (type === "audio") return message.media.some((item) => item.kind === "audio" && !item.voice);
  if (type === "gif") return types.some((kind) => kind === "gif" || kind === "sticker");
  return types.includes(type);
}

function updateSearchSenderOptions() {
  const selected = elements.searchSender.value;
  const searchChats = elements.searchScope.value === "all" ? state.chats : [getActiveChat()].filter(Boolean);
  const senders = [...new Set(searchChats.flatMap((chat) => chat.messages.map((message) => message.sender).filter(Boolean)))]
    .sort((a, b) => a.localeCompare(b, "ru", { sensitivity: "base" }));
  elements.searchSender.replaceChildren(new Option("Все отправители", ""));
  for (const sender of senders) elements.searchSender.append(new Option(sender, sender));
  if (senders.includes(selected)) elements.searchSender.value = selected;
}

function updateSearchCounter() {
  const count = state.searchMatches.length;
  elements.searchCount.textContent = count
    ? `${state.searchResultIndex >= 0 ? state.searchResultIndex + 1 : 0} / ${count.toLocaleString("ru-RU")}`
    : (state.searchQuery ? "0" : "");
  elements.searchPrevious.disabled = count < 1;
  elements.searchNext.disabled = count < 1;
}

function selectSearchResult(index) {
  const result = state.searchMatches[index];
  if (!result) return;
  state.searchResultIndex = index;
  state.searchOpen = true;
  state.jumpMessageId = result.message.id || "";
  state.jumpMessageIndex = result.index;
  const activeChat = getActiveChat();
  const inCurrentWindow = activeChat
    && result.chat.key === activeChat.key
    && result.index >= state.windowStart
    && result.index < state.windowEnd;
  const existingTarget = inCurrentWindow
    ? elements.messageStack.querySelector(`[data-index="${result.index}"]`)
    : null;

  if (existingTarget) {
    elements.searchPanel.hidden = true;
    elements.threadView.hidden = false;
    elements.mediaView.hidden = true;
    elements.globalSearchBar.hidden = false;
    for (const highlighted of elements.messageStack.querySelectorAll(".jump-highlight")) {
      highlighted.classList.remove("jump-highlight");
    }
    existingTarget.classList.add("jump-highlight");
    scrollToMessageStable(existingTarget);
    updateSearchCounter();
    return;
  }

  selectChat(result.chat.key, result.message.id, result.index, true);
  elements.searchPanel.hidden = true;
  elements.threadView.hidden = false;
  elements.mediaView.hidden = true;
  elements.globalSearchBar.hidden = false;
  updateSearchCounter();
}

function navigateSearchResult(direction) {
  if (!state.searchMatches.length) {
    renderSearchResults(elements.messageSearchInput.value);
    if (!state.searchMatches.length) return;
  }
  const length = state.searchMatches.length;
  const nextIndex = state.searchResultIndex < 0
    ? (direction > 0 ? 0 : length - 1)
    : (state.searchResultIndex + direction + length) % length;
  selectSearchResult(nextIndex);
}

function openGlobalSearch() {
  if (!state.chats.length) return;
  closeDatePicker();
  if (!state.searchOpen) {
    elements.searchScope.value = "current";
    state.searchResultIndex = -1;
  }
  state.searchOpen = true;
  elements.globalSearchBar.hidden = false;
  elements.threadView.hidden = true;
  elements.mediaView.hidden = true;
  elements.searchPanel.hidden = false;
  elements.chatInfoPopover.hidden = true;
  updateSearchSenderOptions();
  renderSearchResults(elements.messageSearchInput.value);
  elements.messageSearchInput.focus();
}

function closeGlobalSearch() {
  state.searchOpen = false;
  state.searchQuery = "";
  state.searchMatches = [];
  state.searchResultIndex = -1;
  state.jumpMessageId = "";
  state.jumpMessageIndex = -1;
  elements.messageSearchInput.value = "";
  elements.globalSearchBar.hidden = true;
  elements.searchPanel.hidden = true;
  for (const node of elements.messageStack.querySelectorAll(".jump-highlight")) {
    node.classList.remove("jump-highlight");
  }
  if (state.chats.length) {
    elements.mediaView.hidden = true;
    elements.threadView.hidden = false;
    renderThread("preserve-top");
  }
}

function toggleSearchResults() {
  if (!state.searchOpen) return;
  const showResults = elements.searchPanel.hidden;
  elements.searchPanel.hidden = !showResults;
  elements.threadView.hidden = showResults;
  elements.mediaView.hidden = true;
  if (showResults) renderSearchResults(elements.messageSearchInput.value);
}

function mediaCategory(entry) {
  if (entry.link) return "link";
  const kind = entry.media?.kind || "file";
  if (kind === "image") return "photo";
  return kind;
}

function collectMediaEntries(allChats = elements.mediaAllChats.checked) {
  if (allChats) return state.mediaIndexEntries;
  const activeChat = getActiveChat();
  return activeChat
    ? state.mediaIndexEntries.filter((entry) => entry.chat.key === activeChat.key)
    : [];
}

function updateMediaSenderOptions(entries) {
  const selected = elements.mediaSender.value;
  const senders = [...new Set(entries.map((entry) => entry.sender).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "ru", { sensitivity: "base" }));
  elements.mediaSender.replaceChildren(new Option("Все отправители", ""));
  for (const sender of senders) elements.mediaSender.append(new Option(sender, sender));
  if (senders.includes(selected)) elements.mediaSender.value = selected;
}

function updateMediaPanel(resetScroll = false) {
  const chat = getActiveChat();
  if (!chat) return;
  elements.mediaHeading.textContent = elements.mediaAllChats.checked ? "Общие медиа · все чаты" : `Общие медиа · ${chat.name}`;
  const allEntries = collectMediaEntries();
  updateMediaSenderOptions(allEntries);
  const query = elements.mediaSearchInput.value.trim().toLocaleLowerCase("ru-RU");
  const sender = elements.mediaSender.value;
  const from = dateFieldTimestamp(elements.mediaDateFrom);
  const to = dateFieldTimestamp(elements.mediaDateTo, true);
  state.mediaVisible = allEntries.filter((entry) => {
    if (state.mediaFilter === "voice") {
      if (!entry.media?.voice) return false;
    } else if (state.mediaFilter === "audio") {
      if (entry.kind !== "media" || entry.category !== "audio" || entry.media?.voice) return false;
    } else if (state.mediaFilter === "gif") {
      if (entry.category !== "gif" && entry.category !== "sticker") return false;
    } else if (state.mediaFilter !== "all") {
      if (state.mediaFilter === "link") {
        if (entry.kind !== "link") return false;
      } else if (entry.kind === "link" || entry.category !== state.mediaFilter) {
        return false;
      }
    }
    if (sender && entry.sender !== sender) return false;
    if (from !== null && (!entry.date || entry.date.getTime() < from)) return false;
    if (to !== null && (!entry.date || entry.date.getTime() > to)) return false;
    const searchable = `${entry.chat.name} ${entry.sender} ${entry.caption} ${entry.media?.label || ""} ${entry.link?.url || ""}`
      .toLocaleLowerCase("ru-RU");
    return !query || searchable.includes(query);
  });
  state.mediaRowsSource = null;
  state.mediaRows = [];
  state.mediaRowOffsets = [];
  elements.mediaCount.textContent = formatCount(state.mediaVisible.length, "элемент", "элемента", "элементов");
  for (const tab of elements.mediaTabs.querySelectorAll(".media-tab")) {
    const active = tab.dataset.mediaType === state.mediaFilter;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  }
  if (resetScroll) elements.mediaResults.scrollTop = 0;
  renderMediaVirtual();
}

function makeMediaCard(entry) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "media-card";
  card.setAttribute("aria-label", `${entry.media?.label || entry.link?.text || "Вложение"}, ${formatSearchDate(entry.message)}`);

  const preview = document.createElement("span");
  preview.className = "media-card-preview";
  const icon = document.createElement("span");
  icon.className = "media-card-icon";
  icon.append(makeIcon(mediaIconName(entry.category)));
  if (entry.link) {
    preview.classList.add("is-link");
    const linkText = document.createElement("span");
    linkText.className = "media-link-preview";
    linkText.textContent = entry.link.url;
    preview.append(icon, linkText);
  } else {
    const source = getMediaSource(entry.media);
    const thumbSource = getMediaThumbSource(entry.media);
    const sticker = isStickerAttachment(entry.media);
    const stickerKind = sticker ? stickerFormat(entry.media) : "";
    let previewSource = source;
    if (sticker) previewSource = source;
    else if (isVideoAttachment(entry.media)) previewSource = thumbSource;
    else if (thumbSource) previewSource = thumbSource;
    if (sticker) preview.classList.add("is-sticker");
    if (sticker && stickerKind === "unsupported") {
      preview.append(icon);
      preview.classList.add("is-broken");
    } else if (sticker && stickerKind === "tgs" && previewSource) {
      preview.classList.add("is-sticker", "is-tgs");
      attachTgsSticker(preview, previewSource, "media-card-tgs");
    } else if (sticker && stickerKind === "video" && previewSource) {
      const video = document.createElement("video");
      video.className = "media-card-image media-card-sticker-video";
      video.src = previewSource;
      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.addEventListener("error", () => {
        preview.classList.add("is-broken");
        video.remove();
      }, { once: true });
      preview.append(video);
    } else if (isVideoAttachment(entry.media) && entry.media.exists && !thumbSource) {
      preview.classList.add("is-video-placeholder");
      const placeholder = document.createElement("span");
      placeholder.className = "media-card-video-placeholder";
      placeholder.append(makeIcon("video"));
      preview.append(placeholder);
    } else if ((entry.media.exists || thumbSource) && previewSource) {
      const image = document.createElement("img");
      image.className = "media-card-image";
      image.loading = "lazy";
      image.decoding = "async";
      image.src = previewSource;
      image.alt = entry.media.label || "Вложение из экспорта";
      let triedFallback = false;
      image.addEventListener("error", () => {
        if (!triedFallback && previewSource !== source && source && isImageAttachment(entry.media)) {
          triedFallback = true;
          image.src = source;
          return;
        }
        preview.classList.add("is-broken");
        image.remove();
      });
      preview.append(image);
    } else {
      preview.append(icon);
      if (!entry.media.exists || !source) preview.classList.add("is-broken");
    }
    const badge = document.createElement("span");
    if (isVideoAttachment(entry.media) && entry.media.exists) {
      const play = document.createElement("span");
      play.className = "media-card-play";
      play.setAttribute("aria-hidden", "true");
      preview.append(play);
    }    badge.className = "media-kind-badge";
    badge.textContent = ({
      photo: "Фото",
      video: entry.media.round ? "Кружок" : "Видео",
      audio: entry.media.voice ? "Голосовое" : "Аудио",
      gif: "GIF",
      sticker: "Стикер",
      file: "Файл"
    })[entry.category] || "Медиа";
    preview.append(badge);
  }

  const details = document.createElement("span");
  details.className = "media-card-details";
  const title = document.createElement("strong");
  title.className = "media-card-title";
  title.textContent = entry.media?.label || entry.link?.text || entry.link?.url || "Вложение";
  const sender = document.createElement("span");
  sender.className = "media-card-sender";
  sender.textContent = elements.mediaAllChats.checked ? `${entry.sender} · ${entry.chat.name}` : entry.sender;
  const caption = document.createElement("span");
  caption.className = "media-card-caption";
  caption.textContent = entry.message.text || entry.link?.url || "";
  const date = document.createElement("span");
  date.className = "media-card-date";
  date.textContent = formatSearchDate(entry.message);
  details.append(title, sender, caption, date);
  card.append(preview, details);

  card.addEventListener("click", async () => {
    if (entry.link) {
      try {
        await navigator.clipboard.writeText(entry.link.url);
        showToast("Ссылка скопирована. Внешние страницы не открываются в архиве.");
      } catch {
        showToast("Не удалось скопировать ссылку.", "error");
      }
      jumpToMessage(entry);
      return;
    }
    openViewerForEntry(entry);
  });
  return card;
}

function ensureMediaVirtualSkeleton(content) {
  let top = content.querySelector(":scope > .media-virtual-spacer.is-top");
  let rowsHost = content.querySelector(":scope > .media-virtual-rows");
  let bottom = content.querySelector(":scope > .media-virtual-spacer.is-bottom");
  if (!top || !rowsHost || !bottom) {
    content.replaceChildren();
    top = document.createElement("div");
    top.className = "media-virtual-spacer is-top";
    rowsHost = document.createElement("div");
    rowsHost.className = "media-virtual-rows";
    bottom = document.createElement("div");
    bottom.className = "media-virtual-spacer is-bottom";
    content.append(top, rowsHost, bottom);
  }
  return { top, rowsHost, bottom };
}

function renderMediaVirtual() {
  if (mediaRenderFrame) cancelAnimationFrame(mediaRenderFrame);
  if (mediaRenderTimer) clearTimeout(mediaRenderTimer);
  mediaRenderFrame = requestAnimationFrame(() => {
    mediaRenderFrame = 0;
    if (mediaRenderTimer) {
      clearTimeout(mediaRenderTimer);
      mediaRenderTimer = 0;
    }
    renderMediaRows();
  });
  // requestAnimationFrame is paused in occluded windows; keep the panel usable.
  mediaRenderTimer = setTimeout(() => {
    if (mediaRenderFrame) cancelAnimationFrame(mediaRenderFrame);
    mediaRenderFrame = 0;
    mediaRenderTimer = 0;
    renderMediaRows();
  }, 90);
}

function renderMediaRows() {
  {
    const entries = state.mediaVisible;
    const content = elements.mediaVirtualContent;
    disposeTgsHosts(true);
    const { top: topSpacer, rowsHost, bottom: bottomSpacer } = ensureMediaVirtualSkeleton(content);
    const scrollTop = elements.mediaResults.scrollTop;
    const viewportHeight = elements.mediaResults.clientHeight || 600;
    if (!entries.length) {
      topSpacer.style.height = "0px";
      bottomSpacer.style.height = "0px";
      const empty = makeEmptySearch("image", "Ничего не найдено", "Измените тип медиа, отправителя, дату или поисковый запрос.");
      empty.classList.add("media-empty");
      rowsHost.replaceChildren(empty);
      return;
    }

    const width = Math.min(1120, Math.max(220, elements.mediaResults.clientWidth - 36));
    const columns = Math.max(1, Math.floor((width + 12) / 190));
    if (state.mediaRowsSource !== entries || state.mediaColumns !== columns) {
      const dateGroups = [];
      for (const entry of entries) {
        const key = entry.date
          ? `${entry.date.getFullYear()}-${entry.date.getMonth()}-${entry.date.getDate()}`
          : "unknown";
        let group = dateGroups[dateGroups.length - 1];
        if (!group || group.key !== key) {
          group = { key, label: entry.date ? formatDay(entry.date) : "Дата неизвестна", entries: [] };
          dateGroups.push(group);
        }
        group.entries.push(entry);
      }

      const rows = [];
      for (const group of dateGroups) {
        rows.push({ type: "date", height: 46, label: group.label });
        for (let offset = 0; offset < group.entries.length; offset += columns) {
          rows.push({ type: "items", height: 212, entries: group.entries.slice(offset, offset + columns) });
        }
      }
      state.mediaRows = rows;
      state.mediaRowsSource = entries;
      state.mediaColumns = columns;
      state.mediaRowOffsets = [0];
      for (const row of rows) {
        state.mediaRowOffsets.push(state.mediaRowOffsets[state.mediaRowOffsets.length - 1] + row.height);
      }
    }

    const rows = state.mediaRows;
    const offsets = state.mediaRowOffsets;
    const startOffset = Math.max(0, scrollTop - 500);
    const endOffset = scrollTop + viewportHeight + 500;
    let low = 0;
    let high = rows.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (offsets[middle + 1] < startOffset) low = middle + 1;
      else high = middle;
    }
    const start = low;
    low = start;
    high = rows.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (offsets[middle] < endOffset) low = middle + 1;
      else high = middle;
    }
    const end = low;

    topSpacer.style.height = `${offsets[start]}px`;
    bottomSpacer.style.height = `${offsets[rows.length] - offsets[end]}px`;

    const fragment = document.createDocumentFragment();
    for (let rowIndex = start; rowIndex < end; rowIndex += 1) {
      const row = rows[rowIndex];
      if (row.type === "date") {
        const heading = document.createElement("div");
        heading.className = "media-date-heading";
        heading.style.height = `${row.height}px`;
        const label = document.createElement("span");
        label.textContent = row.label;
        heading.append(label);
        fragment.append(heading);
      } else {
        const gridRow = document.createElement("div");
        gridRow.className = "media-virtual-row";
        gridRow.style.height = `${row.height}px`;
        const grid = document.createElement("div");
        grid.className = "media-grid";
        grid.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
        for (const entry of row.entries) grid.append(makeMediaCard(entry));
        gridRow.append(grid);
        fragment.append(gridRow);
      }
    }
    rowsHost.replaceChildren(fragment);
  }
}

function openMediaPanel(filter = state.mediaFilter) {
  if (!state.chats.length) return;
  stopAllMediaPlayback();
  closeDatePicker();
  state.mediaFilter = filter || "all";
  state.searchOpen = false;
  state.searchQuery = "";
  state.searchMatches = [];
  state.searchResultIndex = -1;
  state.jumpMessageId = "";
  state.jumpMessageIndex = -1;
  elements.messageSearchInput.value = "";
  elements.globalSearchBar.hidden = true;
  elements.searchPanel.hidden = true;
  elements.threadView.hidden = true;
  elements.mediaView.hidden = false;
  elements.chatInfoPopover.hidden = true;
  updateMediaPanel(true);
}

function closeMediaPanel() {
  if (elements.mediaView.hidden) return;
  stopAllMediaPlayback();
  elements.mediaView.hidden = true;
  elements.threadView.hidden = false;
  elements.chatInfoPopover.hidden = true;
}

function toggleMediaPanel() {
  if (elements.mediaView.hidden) openMediaPanel();
  else closeMediaPanel();
}

function viewerMediaPool(entry) {
  const visiblePool = state.mediaVisible.filter((item) => item.kind === "media");
  if (visiblePool.some((item) => item.media === entry.media && item.message === entry.message)) return visiblePool;
  const chatPool = collectMediaEntries(false).filter((item) => item.kind === "media");
  return chatPool.length ? chatPool : [entry];
}

function setViewerChromeHidden(hidden) {
  elements.viewerOverlay.classList.toggle("is-chrome-hidden", Boolean(hidden));
}

function scheduleViewerChromeHide() {
  window.clearTimeout(viewerChromeTimer);
  if (elements.viewerOverlay.hidden) return;
  viewerChromeTimer = window.setTimeout(() => {
    if (elements.viewerOverlay.hidden) return;
    setViewerChromeHidden(true);
  }, 2600);
}

function showViewerChrome() {
  window.clearTimeout(viewerChromeTimer);
  setViewerChromeHidden(false);
  scheduleViewerChromeHide();
}

function openViewerForEntry(entry) {
  if (!entry?.media) return;
  stopAllMediaPlayback();
  closeDatePicker();
  viewerLastFocus = document.activeElement;
  state.viewerItems = viewerMediaPool(entry);
  const index = state.viewerItems.findIndex((item) => item.media === entry.media && item.message === entry.message);
  state.viewerIndex = Math.max(0, index);
  state.viewerZoom = 1;
  state.viewerPanX = 0;
  state.viewerPanY = 0;
  renderViewer();
  elements.viewerOverlay.hidden = false;
  document.body.classList.add("viewer-open");
  showViewerChrome();
  elements.viewerClose.focus();
}

function showViewerError(message = "Файл отсутствует, повреждён или не поддерживается системой.") {
  const error = document.createElement("div");
  error.className = "viewer-error";
  error.append(makeIcon("file"));
  const label = document.createElement("span");
  label.textContent = message;
  error.append(label);
  elements.viewerStage.replaceChildren(error);
}

function fitViewerRound(player) {
  if (!player?.isConnected) return;
  const stage = elements.viewerStage;
  const size = Math.floor(Math.min(stage.clientWidth, stage.clientHeight, 460));
  if (size < 160) return;
  player.style.width = `${size}px`;
  player.style.height = `${size}px`;
}

function buildVideoViewer(entry, media) {
  const source = getMediaSource(media);
  const player = document.createElement("div");
  player.className = "video-player";

  const video = document.createElement("video");
  video.className = "video-player-media";
  video.src = source;
  video.preload = "metadata";
  video.playsInline = true;
  video.tabIndex = 0;
  applyStoredVolume(video, "video");
  const poster = getMediaThumbSource(media);
  if (poster) video.poster = poster;

  const center = document.createElement("button");
  center.type = "button";
  center.className = "video-center-toggle";
  center.setAttribute("aria-label", "Воспроизвести видео");
  const centerIcon = makeIcon("play");
  center.append(centerIcon);

  const controls = document.createElement("div");
  controls.className = "video-controls";

  const row = document.createElement("div");
  row.className = "video-controls-row";

  const volume = document.createElement("div");
  volume.className = "video-volume";
  const volumeButton = document.createElement("button");
  volumeButton.type = "button";
  volumeButton.className = "video-control-button video-volume-button";
  volumeButton.setAttribute("aria-label", "Выключить звук");
  const volumeIcon = makeIcon("volume");
  volumeButton.append(volumeIcon);
  const volumeRange = document.createElement("input");
  volumeRange.type = "range";
  volumeRange.className = "video-volume-range";
  volumeRange.min = "0";
  volumeRange.max = "100";
  volumeRange.step = "1";
  volumeRange.value = "100";
  volumeRange.setAttribute("aria-label", "Громкость");
  volume.append(volumeButton, volumeRange);

  const play = document.createElement("button");
  play.type = "button";
  play.className = "video-control-button video-play-button";
  play.setAttribute("aria-label", "Воспроизвести");
  const playIcon = makeIcon("play");
  play.append(playIcon);

  const right = document.createElement("div");
  right.className = "video-controls-right";
  const speed = document.createElement("button");
  speed.type = "button";
  speed.className = "video-text-button";
  speed.textContent = "1×";
  speed.setAttribute("aria-label", "Скорость воспроизведения");
  const fullscreen = document.createElement("button");
  fullscreen.type = "button";
  fullscreen.className = "video-control-button";
  fullscreen.setAttribute("aria-label", "На весь экран");
  fullscreen.append(makeIcon("expand"));
  const pip = document.createElement("button");
  pip.type = "button";
  pip.className = "video-control-button";
  pip.setAttribute("aria-label", "Картинка в картинке");
  pip.append(makeIcon("pip"));
  if (!document.pictureInPictureEnabled) pip.hidden = true;
  right.append(speed, pip, fullscreen);

  row.append(volume, play, right);

  const progressRow = document.createElement("div");
  progressRow.className = "video-progress-row";
  const currentTime = document.createElement("span");
  currentTime.className = "video-time-current";
  currentTime.textContent = "00:00";
  const progress = document.createElement("input");
  progress.type = "range";
  progress.className = "video-progress-range";
  progress.min = "0";
  progress.max = "1000";
  progress.step = "1";
  progress.value = "0";
  progress.setAttribute("aria-label", "Перемотка видео");
  const durationTime = document.createElement("span");
  durationTime.className = "video-time-duration";
  durationTime.textContent = "-00:00";
  progressRow.append(currentTime, progress, durationTime);

  controls.append(row, progressRow);
  player.append(video, center, controls);
  let seeking = false;

  function syncVolume() {
    const muted = video.muted || video.volume === 0;
    volumeIcon.innerHTML = icons[muted ? "mute" : "volume"];
    volumeButton.classList.toggle("is-muted", muted);
    volumeButton.setAttribute("aria-label", muted ? "Включить звук" : "Выключить звук");
    volumeRange.value = String(Math.round((muted ? 0 : video.volume) * 100));
  }

  function syncPlayback() {
    const playing = !video.paused && !video.ended;
    const icon = icons[playing ? "pause" : "play"];
    playIcon.innerHTML = icon;
    centerIcon.innerHTML = icon;
    play.setAttribute("aria-label", playing ? "Пауза" : "Воспроизвести");
    center.setAttribute("aria-label", playing ? "Пауза" : "Воспроизвести");
    player.classList.toggle("is-playing", playing);
  }

  function syncProgress() {
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    const current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
    if (!seeking && duration > 0) progress.value = String(Math.round((current / duration) * 1000));
    currentTime.textContent = formatMiniTime(current);
    durationTime.textContent = duration > 0 ? `-${formatMiniTime(Math.max(0, duration - current))}` : "-00:00";
  }

  function togglePlay() {
    if (video.paused || video.ended) {
      video.play().catch(() => showToast("Не удалось воспроизвести видео.", "error"));
    } else {
      video.pause();
    }
  }

  center.addEventListener("click", togglePlay);
  play.addEventListener("click", togglePlay);
  video.addEventListener("click", togglePlay);
  video.addEventListener("play", syncPlayback);
  video.addEventListener("pause", syncPlayback);
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    syncPlayback();
    syncProgress();
  });
  video.addEventListener("timeupdate", syncProgress);
  video.addEventListener("loadedmetadata", syncProgress);
  video.addEventListener("durationchange", syncProgress);
  video.addEventListener("volumechange", syncVolume);
  video.addEventListener("dblclick", async () => {
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    else await player.requestFullscreen().catch(() => {});
  });
  video.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      togglePlay();
    } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      event.stopPropagation();
      video.currentTime = Math.min(video.duration || 0,
        Math.max(0, video.currentTime + (event.key === "ArrowRight" ? 5 : -5)));
    }
  });

  volumeButton.addEventListener("click", () => {
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 0.7;
    } else {
      video.muted = true;
    }
    syncVolume();
  });
  volumeRange.addEventListener("input", () => {
    const value = Number(volumeRange.value) / 100;
    video.volume = value;
    video.muted = value === 0;
    syncVolume();
  });
  volume.addEventListener("wheel", (event) => {
    event.preventDefault();
    video.muted = false;
    video.volume = Math.min(1, Math.max(0, video.volume + (event.deltaY < 0 ? 0.05 : -0.05)));
    syncVolume();
  }, { passive: false });

  progress.addEventListener("pointerdown", () => { seeking = true; });
  progress.addEventListener("input", () => {
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    if (duration > 0) video.currentTime = (Number(progress.value) / 1000) * duration;
    syncProgress();
  });
  progress.addEventListener("change", () => { seeking = false; syncProgress(); });
  progress.addEventListener("pointerup", () => { seeking = false; syncProgress(); });

  speed.addEventListener("click", () => {
    const rates = [1, 1.5, 2];
    const current = rates.findIndex((rate) => Math.abs(rate - (video.playbackRate || 1)) < 0.01);
    const next = rates[(current + 1) % rates.length] || 1;
    video.playbackRate = next;
    speed.textContent = `${next}×`;
    speed.setAttribute("aria-label", `Скорость ${next}×`);
  });
  fullscreen.addEventListener("click", async () => {
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    else await player.requestFullscreen().catch(() => showToast("Не удалось открыть полноэкранный режим.", "error"));
  });
  pip.addEventListener("click", async () => {
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await video.requestPictureInPicture();
    } catch {
      showToast("Картинка в картинке недоступна для этого видео.", "error");
    }
  });

  syncVolume();
  syncPlayback();
  syncProgress();
  return player;
}

function renderViewer() {
  const entry = state.viewerItems[state.viewerIndex];
  if (!entry) return;
  if (!elements.viewerOverlay.hidden) showViewerChrome();
  const media = entry.media;
  const source = getMediaSource(media);
  const isSticker = isStickerAttachment(media);
  const isImage = isImageAttachment(media);
  const isVideo = isVideoAttachment(media);
  const isAudio = isAudioAttachment(media);
  const isDocument = !isImage && !isVideo && !isAudio && !isSticker;
  const isAvailable = Boolean(media.exists && source);
  disposeTgsHosts(true);
  elements.viewerStage.replaceChildren();
  elements.viewerTitle.textContent = media.label || getBaseName(media.path) || "Вложение";
  elements.viewerDetails.textContent = [
    entry.chat.name,
    entry.sender,
    formatSearchDate(entry.message),
    humanFileSize(media.size)
  ].filter(Boolean).join(" · ");
  elements.viewerCaption.textContent = entry.message.text || "";
  elements.viewerOpenFile.hidden = !isDocument || !isAvailable;
  elements.viewerSaveCopy.hidden = !isDocument || !isAvailable;
  elements.viewerZoomIn.hidden = !isImage || !isAvailable;
  elements.viewerZoomOut.hidden = elements.viewerZoomIn.hidden;
  elements.viewerPrevious.disabled = state.viewerItems.length < 2;
  elements.viewerNext.disabled = state.viewerItems.length < 2;

  if (!media.exists || !source) {
    showViewerError();
    return;
  }
  if (isSticker) {
    const format = stickerFormat(media);
    if (format === "tgs") {
      attachTgsSticker(elements.viewerStage, source, "viewer-sticker-tgs");
      return;
    }
    if (format === "video") {
      const sticker = document.createElement("video");
      sticker.className = "viewer-sticker-video";
      sticker.src = source;
      sticker.autoplay = true;
      sticker.loop = true;
      sticker.muted = true;
      sticker.playsInline = true;
      sticker.setAttribute("playsinline", "");
      sticker.addEventListener("error", () => showViewerError());
      elements.viewerStage.append(sticker);
      return;
    }
    const sticker = document.createElement("img");
    sticker.className = "viewer-sticker";
    sticker.src = source;
    sticker.alt = media.label || "Стикер";
    sticker.draggable = false;
    sticker.addEventListener("error", () => showViewerError());
    elements.viewerStage.append(sticker);
    return;
  }
  if (isImage) {
    const image = document.createElement("img");
    image.className = "viewer-image";
    image.src = source;
    image.alt = media.label || "Изображение";
    image.draggable = false;
    image.style.transform = `translate(${state.viewerPanX}px, ${state.viewerPanY}px) scale(${state.viewerZoom})`;
    image.addEventListener("error", () => showViewerError());
    image.addEventListener("pointerdown", (event) => {
      if (state.viewerZoom <= 1) return;
      draggingViewer = true;
      viewerPointer = { x: event.clientX, y: event.clientY, panX: state.viewerPanX, panY: state.viewerPanY };
      image.classList.add("is-dragging");
      image.setPointerCapture(event.pointerId);
    });
    image.addEventListener("pointermove", (event) => {
      if (!draggingViewer || !viewerPointer) return;
      state.viewerPanX = viewerPointer.panX + event.clientX - viewerPointer.x;
      state.viewerPanY = viewerPointer.panY + event.clientY - viewerPointer.y;
      image.style.transform = `translate(${state.viewerPanX}px, ${state.viewerPanY}px) scale(${state.viewerZoom})`;
    });
    const stopDrag = () => {
      draggingViewer = false;
      viewerPointer = null;
      image.classList.remove("is-dragging");
    };
    image.addEventListener("pointerup", stopDrag);
    image.addEventListener("pointercancel", stopDrag);
    elements.viewerStage.append(image);
    return;
  }
  if (isVideo && media.round) {
    const player = buildRoundPlayer(entry, media, { large: true });
    elements.viewerStage.append(player);
    requestAnimationFrame(() => requestAnimationFrame(() => fitViewerRound(player)));
    return;
  }
  if (isAudio && isVoiceAttachment(media)) {
    elements.viewerStage.append(buildVoicePlayer(entry, media, { large: true }));
    return;
  }
  if (isVideo) {
    elements.viewerStage.append(buildVideoViewer(entry, media));
    return;
  }
  if (isVideo || isAudio) {
    const playerType = isVideo ? "video" : "audio";
    const player = document.createElement(playerType);
    player.className = `viewer-${playerType}`;
    player.controls = true;
    player.preload = "metadata";
    player.src = source;
    applyStoredVolume(player, playerType === "video" ? "video" : "audio");
    if (playerType === "video") {
      const poster = getMediaThumbSource(media);
      if (poster) player.poster = poster;
    }
    player.addEventListener("error", () => showViewerError());
    elements.viewerStage.append(player);
    return;
  }
  const card = document.createElement("div");
  card.className = "viewer-document-card";
  const icon = document.createElement("span");
  icon.className = "viewer-document-icon";
  icon.append(makeIcon("file"));
  const name = document.createElement("strong");
  name.textContent = media.label || getBaseName(media.path);
  const size = document.createElement("span");
  size.textContent = humanFileSize(media.size) || "Размер не указан";
  card.append(icon, name, size);
  elements.viewerStage.append(card);
}

function stepViewer(direction) {
  if (!state.viewerItems.length) return;
  stopAllMediaPlayback();
  state.viewerIndex = (state.viewerIndex + direction + state.viewerItems.length) % state.viewerItems.length;
  state.viewerZoom = 1;
  state.viewerPanX = 0;
  state.viewerPanY = 0;
  renderViewer();
}

function closeViewer() {
  if (elements.viewerOverlay.hidden) return;
  window.clearTimeout(viewerChromeTimer);
  setViewerChromeHidden(false);
  stopAllMediaPlayback();
  elements.viewerOverlay.hidden = true;
  document.body.classList.remove("viewer-open");
  elements.viewerStage.querySelectorAll("video, audio").forEach((media) => media.pause());
  elements.viewerStage.replaceChildren();
  state.viewerItems = [];
  state.viewerIndex = -1;
  if (viewerLastFocus?.isConnected) viewerLastFocus.focus();
}

function updateViewerZoom(amount) {
  const image = elements.viewerStage.querySelector(".viewer-image");
  if (!image) return;
  state.viewerZoom = Math.min(5, Math.max(0.5, state.viewerZoom + amount));
  if (state.viewerZoom <= 1) {
    state.viewerZoom = 1;
    state.viewerPanX = 0;
    state.viewerPanY = 0;
  }
  image.style.transform = `translate(${state.viewerPanX}px, ${state.viewerPanY}px) scale(${state.viewerZoom})`;
}

async function downloadBrowserMedia(entry) {
  const source = getMediaSource(entry.media);
  if (!source) throw new Error("Файл вложения отсутствует.");
  const link = document.createElement("a");
  link.href = source;
  link.download = entry.media.label || getBaseName(entry.media.path) || "attachment";
  link.rel = "noopener";
  link.click();
}

function jumpToMessage(entry) {
  if (!entry?.chat) return;
  closeViewer();
  selectChat(entry.chat.key, entry.message.id, entry.messageIndex);
}

async function openViewerFile() {
  const entry = state.viewerItems[state.viewerIndex];
  if (!entry?.media) return;
  const archiveId = entry.media.archiveId || state.archiveId;
  try {
    if (archiveId && window.telegramArchive) {
      await window.telegramArchive.openMedia(archiveId, entry.media.path);
    } else {
      await downloadBrowserMedia(entry);
    }
  } catch (error) {
    showToast(error.message || "Не удалось открыть файл.", "error");
  }
}

async function saveViewerCopy() {
  const entry = state.viewerItems[state.viewerIndex];
  if (!entry?.media) return;
  const archiveId = entry.media.archiveId || state.archiveId;
  try {
    if (archiveId && window.telegramArchive) {
      const saved = await window.telegramArchive.saveMediaCopy(
        archiveId,
        entry.media.path,
        entry.media.label || getBaseName(entry.media.path)
      );
      if (saved) showToast("Копия сохранена. Исходный экспорт не изменён.");
    } else {
      await downloadBrowserMedia(entry);
    }
  } catch (error) {
    showToast(error.message || "Не удалось сохранить копию.", "error");
  }
}

function updateScrollBottomButton() {
  const scroller = elements.messageScroller;
  if (!scroller || elements.threadView.hidden) return;
  const awayFromBottom = threadContentBottom() - scroller.scrollTop - scroller.clientHeight > 420;
  elements.scrollToBottom.classList.toggle("is-visible", awayFromBottom);
}

function handleMessageScrollerScroll() {
  updateScrollBottomButton();
  schedulePositionSave();
  const chat = getActiveChat();
  if (!chat || elements.threadView.hidden) return;
  if (performance.now() < jumpSuppressLoadUntil) return;
  if (performance.now() < scrollLoadLock) return;
  const scroller = elements.messageScroller;
  const rows = elements.messageStack.querySelectorAll("[data-index]");
  if (!rows.length) return;
  const windowSize = Math.max(240, state.windowEnd - state.windowStart);
  const scrollerRect = scroller.getBoundingClientRect();
  const firstRect = rows[0].getBoundingClientRect();
  const lastRect = rows[rows.length - 1].getBoundingClientRect();

  if (scroller.scrollTop <= 2 && state.windowStart > 0) {
    state.windowStart = 0;
    state.windowEnd = Math.min(chat.messages.length, windowSize);
    scrollLoadLock = performance.now() + 140;
    renderThread("top");
    return;
  }
  if (firstRect.top > scrollerRect.top - 120 && state.windowStart > 0) {
    state.windowStart = Math.max(0, state.windowStart - 160);
    state.windowEnd = Math.min(chat.messages.length, state.windowStart + windowSize);
    scrollLoadLock = performance.now() + 140;
    renderThread("preserve-top");
    return;
  }

  const scrollBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight;
  if (scrollBottom <= 2 && state.windowEnd < chat.messages.length) {
    state.windowEnd = chat.messages.length;
    state.windowStart = Math.max(0, state.windowEnd - windowSize);
    scrollLoadLock = performance.now() + 140;
    renderThread("bottom");
    return;
  }
  if (lastRect.bottom < scrollerRect.bottom + 120 && state.windowEnd < chat.messages.length) {
    state.windowEnd = Math.min(chat.messages.length, state.windowEnd + 160);
    state.windowStart = Math.max(0, state.windowEnd - windowSize);
    scrollLoadLock = performance.now() + 140;
    renderThread("preserve-bottom");
  }
}

function scrollToLatestMessage() {
  const chat = getActiveChat();
  if (!chat) return;
  state.windowStart = Math.max(0, chat.messages.length - 240);
  state.windowEnd = chat.messages.length;
  renderThread("bottom");
}

function applyTheme(theme, save = true) {
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = resolved;
  const label = elements.themeToggle.querySelector("span");
  if (label) label.textContent = resolved === "dark" ? "Светлая тема" : "Тёмная тема";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolved === "dark" ? "#18232b" : "#f5f8fa");
  if (save) {
    try {
      localStorage.setItem("telegram-archive-theme", resolved);
    } catch {
      // Preferences are optional when browser storage is disabled.
    }
  }
}

function applyAutoOpenSetting(enabled) {
  elements.autoOpenToggle.setAttribute("aria-pressed", String(Boolean(enabled)));
  elements.autoOpenState.textContent = enabled ? t("вкл") : t("выкл");
}

function updateLanguageButton() {
  elements.languageState.textContent = uiIsEnglish() ? "EN" : "RU";
  elements.languageToggle.setAttribute("aria-pressed", String(uiIsEnglish()));
}

function refreshUiLanguage() {
  applyTheme(document.documentElement.dataset.theme, false);
  applyAutoOpenSetting(elements.autoOpenToggle.getAttribute("aria-pressed") === "true");
  renderChats();
  renderWelcomeRecents();
  const chat = getActiveChat();
  if (chat) {
    const messageCount = state.chats.reduce((sum, item) => sum + item.messages.length, 0);
    elements.archiveCount.textContent = `${formatCount(state.chats.length, "чат", "чата", "чатов")} · ${formatCount(messageCount, "сообщение", "сообщения", "сообщений")}`;
    updateHeader(chat);
    if (!elements.mediaView.hidden) updateMediaPanel();
    else if (state.searchOpen) renderSearchResults(elements.messageSearchInput.value);
    else renderThread("preserve-top");
  }
  elements.chatInfoPopover.hidden = true;
  elements.toast.classList.remove("is-visible");
  translateUi(document.body);
  updateLanguageButton();
}

async function changeUiLanguage(language, notifyMain = true) {
  if (language === uiLanguage) {
    updateLanguageButton();
    return;
  }
  applyUiLanguage(language);
  updateLanguageButton();
  refreshUiLanguage();
  if (notifyMain) {
    try {
      await window.telegramArchive?.setLanguage?.(language);
    } catch (error) {
      showToast(error.message || "Не удалось сохранить язык интерфейса.", "error");
    }
  }
}

async function loadAppSettings() {
  if (!window.telegramArchive?.getSettings) return;
  try {
    const settings = await window.telegramArchive.getSettings();
    applyAutoOpenSetting(Boolean(settings?.autoOpenLast));
    if (settings?.language && settings.language !== uiLanguage) {
      await changeUiLanguage(settings.language, false);
    }
  } catch {
    applyAutoOpenSetting(false);
  }
}

async function refreshRecentFolders() {
  if (!window.telegramArchive) {
    elements.recentMenu.hidden = true;
    if (elements.recentSeparator) elements.recentSeparator.hidden = true;
    if (elements.welcomeRecents) elements.welcomeRecents.hidden = true;
    return;
  }
  try {
    state.recents = await window.telegramArchive.getRecentFolders();
  } catch {
    state.recents = [];
  }
  elements.recentMenu.hidden = state.recents.length === 0;
  if (elements.recentSeparator) elements.recentSeparator.hidden = state.recents.length === 0;
  elements.recentList.replaceChildren();
  renderWelcomeRecents();
  for (const recent of state.recents) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "menu-item recent-menu-item";
    button.title = recent.name;
    const icon = document.createElement("span");
    icon.className = "recent-folder-dot";
    icon.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.textContent = recent.name;
    button.append(icon, label);
    button.addEventListener("click", async () => {
      elements.menuPopover.hidden = true;
      setLoading(true, "Открываю недавнюю папку…", recent.name);
      try {
        const payload = await window.telegramArchive.openRecent(recent.id);
        if (payload) applyArchivePayload(payload);
        else setLoading(false);
      } catch (error) {
        setLoading(false);
        showToast(error.message || "Не удалось открыть недавнюю папку.", "error");
      }
    });
    elements.recentList.append(button);
  }
  if (state.recents.length && typeof window.telegramArchive.clearRecentFolders === "function") {
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "menu-item recent-clear";
    clear.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7h15M9 7V4.5h6V7m-8.5 0 1 13h9l1-13M10 10.5v6m4-6v6"/></svg>';
    const label = document.createElement("span");
    label.textContent = "Очистить недавние";
    clear.append(label);
    clear.addEventListener("click", async () => {
      try {
        await window.telegramArchive.clearRecentFolders();
        state.recents = [];
        await refreshRecentFolders();
        showToast("Список недавних очищен.");
      } catch (error) {
        showToast(error.message || "Не удалось очистить недавние.", "error");
      }
    });
    elements.recentList.append(clear);
  }
}

function renderWelcomeRecents() {
  if (!elements.welcomeRecents || !elements.welcomeRecentList) return;
  const visible = state.recents.length > 0 && elements.welcomeScreen && !elements.welcomeScreen.hidden;
  elements.welcomeRecents.hidden = !visible;
  elements.welcomeRecentList.replaceChildren();
  if (!visible) return;
  for (const recent of state.recents.slice(0, 6)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "welcome-recent";
    button.title = recent.name;
    const name = document.createElement("span");
    name.className = "welcome-recent-name";
    name.textContent = recent.name;
    const meta = document.createElement("span");
    meta.className = "welcome-recent-meta";
    meta.textContent = "открыть";
    button.append(name, meta);
    button.addEventListener("click", async () => {
      setLoading(true, "Открываю недавнюю папку…", recent.name);
      try {
        const payload = await window.telegramArchive.openRecent(recent.id);
        if (payload) applyArchivePayload(payload);
        else setLoading(false);
      } catch (error) {
        setLoading(false);
        showToast(error.message || "Не удалось открыть недавнюю папку.", "error");
      }
    });
    elements.welcomeRecentList.append(button);
  }
}

function transcriptMediaKind(media) {
  if (isStickerAttachment(media)) return t("Стикер");
  if (isVoiceAttachment(media)) return t("Голосовое");
  if (isVideoAttachment(media)) return t(media.round ? "Кружок" : "Видео");
  if (media?.kind === "gif") return "GIF";
  if (isImageAttachment(media)) return t("Фото");
  if (isAudioAttachment(media)) return t("Аудио");
  return t("Файл");
}

function transcriptOneLine(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function buildChatTranscript(chat) {
  const lines = [];
  const exportedAt = new Date();
  lines.push(t("Архив переписок — текстовая выгрузка"));
  lines.push(`${t("Чат:")} ${chat.name}`);
  if (chat.archiveName) lines.push(`${t("Архив:")} ${chat.archiveName}`);
  lines.push(`${t("Сообщений:")} ${chat.messages.length.toLocaleString(uiLocale())}`);
  lines.push(`${t("Выгружено:")} ${new Intl.DateTimeFormat(uiLocale(), { dateStyle: "long", timeStyle: "short" }).format(exportedAt)}`);

  let currentDay = "";
  for (const message of chat.messages) {
    if (message.date) {
      const dayKey = dateToIso(message.date);
      if (dayKey !== currentDay) {
        currentDay = dayKey;
        lines.push("");
        lines.push(`── ${new Intl.DateTimeFormat(uiLocale(), { day: "numeric", month: "long", year: "numeric" }).format(message.date)} ──`);
        lines.push("");
      }
    }
    const time = message.date ? formatTime(message.date) : (message.timeLabel || "");
    const timePrefix = time ? `[${time}] ` : "";
    if (message.service) {
      lines.push(`${timePrefix}${transcriptOneLine(message.text) || t("Событие чата")}`);
      continue;
    }
    const sender = transcriptOneLine(message.sender) || (message.outgoing ? t("Вы") : t("Без отправителя"));
    const text = String(message.text || "").trim();
    lines.push(`${timePrefix}${sender}${text ? `: ${text}` : ""}`);
    if (message.reply) lines.push(`    ↳ ${t("Ответ на:")} ${transcriptOneLine(message.reply)}`);
    if (message.forwarded) lines.push(`    ↳ ${t("Переслано:")} ${transcriptOneLine(message.forwarded)}`);
    for (const media of message.media) {
      const details = [];
      if (media.duration) details.push(media.duration);
      if (media.size) details.push(humanFileSize(media.size));
      if (!media.exists) details.push(t("нет файла в экспорте"));
      const label = media.label || getBaseName(media.path) || t("Вложение");
      lines.push(`    [${transcriptMediaKind(media)}] ${label}${details.length ? ` · ${details.join(" · ")}` : ""}`);
    }
    for (const link of message.links) {
      if (link.url || link.text) lines.push(`    ${t("Ссылка:")} ${link.url || link.text}`);
    }
    if (message.reactions.length) {
      const reactions = message.reactions
        .map((reaction) => `${reaction.emoji}${reaction.count ? ` ${reaction.count}` : ""}`)
        .join("  ");
      lines.push(`    ${t("Реакции:")} ${reactions}`);
    }
  }

  lines.push("");
  return `${lines.join("\n")}\n`;
}

function exportFileName(chat) {
  const base = String(chat?.name || "Переписка")
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80) || "Переписка";
  return `${base} — переписка.txt`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildChatHtml(chat) {
  const parts = [];
  let currentDay = "";
  const dateFormat = new Intl.DateTimeFormat(uiLocale(), { day: "numeric", month: "long", year: "numeric" });
  for (const message of chat.messages) {
    if (message.date) {
      const dayKey = dateToIso(message.date);
      if (dayKey !== currentDay) {
        currentDay = dayKey;
        parts.push(`<h2 class="day">${escapeHtml(dateFormat.format(message.date))}</h2>`);
      }
    }
    const time = message.date ? formatTime(message.date) : (message.timeLabel || "");
    if (message.service) {
      parts.push(`<p class="service">${time ? `<time>${escapeHtml(time)}</time> ` : ""}${escapeHtml(message.text || t("Событие чата"))}</p>`);
      continue;
    }
    const sender = message.sender || (message.outgoing ? t("Вы") : t("Без отправителя"));
    const blocks = [];
    blocks.push(`<header><span class="sender">${escapeHtml(sender)}</span>${time ? `<time>${escapeHtml(time)}</time>` : ""}</header>`);
    if (message.reply) blocks.push(`<p class="reply">${t("Ответ на:")} ${escapeHtml(transcriptOneLine(message.reply))}</p>`);
    if (message.forwarded) blocks.push(`<p class="forwarded">${t("Переслано:")} ${escapeHtml(transcriptOneLine(message.forwarded))}</p>`);
    if (message.text) blocks.push(`<div class="text">${escapeHtml(message.text).replace(/\n/g, "<br>")}</div>`);
    for (const media of message.media) {
      const details = [];
      if (media.duration) details.push(media.duration);
      if (media.size) details.push(humanFileSize(media.size));
      if (!media.exists) details.push(t("нет файла в экспорте"));
      const label = media.label || getBaseName(media.path) || t("Вложение");
      blocks.push(`<div class="media">[${escapeHtml(transcriptMediaKind(media))}] ${escapeHtml(label)}${details.length ? ` · ${escapeHtml(details.join(" · "))}` : ""}</div>`);
    }
    for (const link of message.links) {
      if (!link.url && !link.text) continue;
      const url = link.url || "";
      blocks.push(`<div class="link">${t("Ссылка:")} ${url ? `<a href="${escapeHtml(url)}" rel="noreferrer noopener">${escapeHtml(url)}</a>` : escapeHtml(link.text || "")}</div>`);
    }
    if (message.reactions.length) {
      blocks.push(`<div class="reactions">${escapeHtml(message.reactions.map((reaction) => `${reaction.emoji}${reaction.count ? ` ${reaction.count}` : ""}`).join("  "))}</div>`);
    }
    parts.push(`<article class="message${message.outgoing ? " outgoing" : ""}">${blocks.join("")}</article>`);
  }
  const title = escapeHtml(`${chat.name} — переписка`);
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
:root { color-scheme: light; }
body { max-width: 760px; margin: 0 auto; padding: 42px 32px 80px; color: #1b2620; background: #f4f3ed; font-family: Georgia, "Times New Roman", serif; font-size: 15px; line-height: 1.55; }
h1 { margin: 0 0 4px; font-size: 24px; font-weight: 600; }
.meta { margin: 0 0 34px; color: #6d746e; font-size: 12px; }
.day { margin: 32px 0 10px; padding-top: 8px; color: #8a6526; border-top: 1px solid #d8d7cf; font-size: 13px; font-style: italic; font-weight: 400; }
.message { margin: 0 0 18px; break-inside: avoid; }
.message header { display: flex; align-items: baseline; gap: 10px; }
.sender { font-weight: 700; }
.message time { margin-left: auto; color: #7c837d; font-size: 11px; font-variant-numeric: tabular-nums; }
.text { margin-top: 3px; white-space: normal; }
.reply, .forwarded { margin: 5px 0 0; padding-left: 9px; color: #5d665f; border-left: 2px solid #c9b58d; font-size: 13px; }
.forwarded { font-style: italic; }
.media, .link, .reactions { margin-top: 5px; color: #4d5a51; font-size: 12.5px; }
.link a { color: #2a6a55; }
.outgoing .sender { color: #2a6a55; }
.service { margin: 14px 0; color: #6d746e; font-size: 12px; font-style: italic; text-align: center; }
.service time { color: #8a8f89; }
@media print { body { max-width: none; padding: 0; background: #fff; } .message { break-inside: avoid; } }
</style>
</head>
<body>
<h1>${escapeHtml(chat.name)}</h1>
<p class="meta">${escapeHtml(chat.archiveName || t("Архив переписок"))} · ${formatCount(chat.messages.length, "сообщение", "сообщения", "сообщений")} · ${t("Выгружено:")} ${escapeHtml(new Intl.DateTimeFormat(uiLocale(), { dateStyle: "long", timeStyle: "short" }).format(new Date()))}</p>
${parts.join("\n")}
</body>
</html>`;
}

function downloadBlobFile(content, fileName, type = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

async function exportChatHtml() {
  const chat = getActiveChat();
  if (!chat) {
    showToast("Сначала откройте чат, который нужно выгрузить.", "error");
    return;
  }
  const content = buildChatHtml(chat);
  const suggestedName = exportFileName(chat).replace(/\.txt$/i, ".html");
  if (window.telegramArchive?.exportHtml) {
    try {
      const result = await window.telegramArchive.exportHtml({ suggestedName, content });
      if (result?.saved) showToast(`HTML-копия чата сохранена: ${getBaseName(result.filePath || suggestedName)}`);
    } catch (error) {
      showToast(error.message || "Не удалось сохранить HTML-копию чата.", "error");
    }
    return;
  }
  downloadBlobFile(content, suggestedName, "text/html;charset=utf-8");
  showToast("HTML-копия чата сохранена.");
}

async function exportChatPdf() {
  const chat = getActiveChat();
  if (!chat) {
    showToast("Сначала откройте чат, который нужно выгрузить.", "error");
    return;
  }
  if (!window.telegramArchive?.exportPdf) {
    showToast("PDF-экспорт доступен в настольном приложении.", "error");
    return;
  }
  const content = buildChatHtml(chat);
  const suggestedName = exportFileName(chat).replace(/\.txt$/i, ".pdf");
  try {
    const result = await window.telegramArchive.exportPdf({ suggestedName, content });
    if (result?.saved) showToast(`PDF-копия чата сохранена: ${getBaseName(result.filePath || suggestedName)}`);
  } catch (error) {
    showToast(error.message || "Не удалось сохранить PDF-копию чата.", "error");
  }
}

function collectChatAttachments(chat) {
  const seen = new Set();
  const attachments = [];
  for (const message of chat.messages) {
    for (const media of message.media) {
      if (!media?.exists || !media.path) continue;
      const archiveId = media.archiveId || state.archiveId;
      if (!archiveId) continue;
      const key = `${archiveId}|${media.path}`;
      if (seen.has(key)) continue;
      seen.add(key);
      attachments.push({
        archiveId,
        path: media.path,
        name: media.label || getBaseName(media.path)
      });
    }
  }
  return attachments;
}

async function exportAllChats(options = {}) {
  if (!state.chats.length) {
    showToast("Нет открытых чатов для выгрузки.", "error");
    return;
  }
  const withAttachments = Boolean(options.withAttachments);
  const documents = state.chats.map((chat) => ({
    suggestedName: exportFileName(chat),
    content: buildChatTranscript(chat),
    attachments: withAttachments ? collectChatAttachments(chat) : []
  }));
  if (window.telegramArchive?.exportBatch) {
    try {
      const result = await window.telegramArchive.exportBatch(documents, withAttachments);
      if (result?.saved) {
        const mediaNote = withAttachments ? ` Вложений: ${result.attachments || 0}.` : "";
        showToast(`Выгружено чатов: ${result.files}.${mediaNote} Папка: ${getBaseName(result.directory || "")}`);
      }
    } catch (error) {
      showToast(error.message || "Не удалось выполнить пакетную выгрузку.", "error");
    }
    return;
  }
  documents.forEach((document, index) => {
    window.setTimeout(() => downloadBlobFile(document.content, document.suggestedName), index * 250);
  });
  showToast(withAttachments
    ? "В браузере копируются только тексты чатов."
    : `Начата выгрузка чатов: ${documents.length}.`);
}

async function exportAllChatsWithAttachments() {
  return exportAllChats({ withAttachments: true });
}

async function exportActiveChat() {
  const chat = getActiveChat();
  if (!chat) {
    showToast("Сначала откройте чат, который нужно выгрузить.", "error");
    return;
  }
  const content = buildChatTranscript(chat);
  const suggestedName = exportFileName(chat);

  if (window.telegramArchive?.exportText) {
    try {
      const result = await window.telegramArchive.exportText({ suggestedName, content });
      if (result?.saved) {
        showToast(`Текстовая копия чата сохранена: ${getBaseName(result.filePath || suggestedName)}`);
      }
    } catch (error) {
      showToast(error.message || "Не удалось сохранить текстовую копию чата.", "error");
    }
    return;
  }

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = suggestedName;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
  showToast("Текстовая копия чата сохранена.");
}

function updateChatInfo() {
  const chat = getActiveChat();
  if (!chat) return;
  if (!elements.chatInfoPopover.hidden) {
    elements.chatInfoPopover.hidden = true;
    elements.headerProfileButton?.setAttribute("aria-expanded", "false");
    return;
  }
  const entries = state.mediaIndexEntries.filter((entry) => entry.chat.key === chat.key);
  const counts = {
    photo: entries.filter((entry) => entry.kind === "media" && entry.category === "photo").length,
    video: entries.filter((entry) => entry.kind === "media" && entry.category === "video").length,
    file: entries.filter((entry) => entry.kind === "media" && entry.category === "file").length,
    audio: entries.filter((entry) => entry.kind === "media" && entry.category === "audio" && !entry.media.voice).length,
    voice: entries.filter((entry) => entry.kind === "media" && entry.media.voice).length,
    link: entries.filter((entry) => entry.kind === "link").length,
    gif: entries.filter((entry) => entry.kind === "media" && (entry.category === "gif" || entry.category === "sticker")).length
  };

  const popover = elements.chatInfoPopover;
  popover.replaceChildren();
  popover.hidden = false;
  elements.headerProfileButton?.setAttribute("aria-expanded", "true");

  const head = document.createElement("div");
  head.className = "profile-head";
  head.append(makeAvatar(chat.name, "profile-avatar", chat.avatarPath));
  const headCopy = document.createElement("div");
  headCopy.className = "profile-head-copy";
  const title = document.createElement("strong");
  title.textContent = chat.name;
  const detail = document.createElement("span");
  detail.textContent = `${formatCount(chat.messages.length, "сообщение", "сообщения", "сообщений")} · ${chat.archiveName || "архив"}`;
  headCopy.append(title, detail);
  head.append(headCopy);
  popover.append(head);

  const sections = [
    { filter: "photo", label: "Фотографии", icon: "image", count: counts.photo },
    { filter: "video", label: "Видео", icon: "video", count: counts.video },
    { filter: "file", label: "Файлы", icon: "file", count: counts.file },
    { filter: "audio", label: "Аудиофайлы", icon: "audio", count: counts.audio },
    { filter: "voice", label: "Голосовые сообщения", icon: "audio", count: counts.voice },
    { filter: "link", label: "Ссылки", icon: "link", count: counts.link },
    { filter: "gif", label: "GIF и стикеры", icon: "image", count: counts.gif }
  ];

  const list = document.createElement("div");
  list.className = "profile-sections";
  for (const section of sections) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "profile-section";
    button.disabled = section.count === 0;
    button.append(makeIcon(section.icon, "profile-section-icon"));
    const label = document.createElement("span");
    label.textContent = section.label;
    const count = document.createElement("span");
    count.className = "profile-count";
    count.textContent = section.count.toLocaleString("ru-RU");
    button.append(label, count);
    button.addEventListener("click", () => {
      popover.hidden = true;
      elements.headerProfileButton?.setAttribute("aria-expanded", "false");
      openMediaPanel(section.filter);
    });
    list.append(button);
  }
  popover.append(list);

  const actions = document.createElement("div");
  actions.className = "profile-actions";
  const search = document.createElement("button");
  search.type = "button";
  search.className = "profile-action";
  search.textContent = "Поиск в чате";
  search.addEventListener("click", () => {
    popover.hidden = true;
    elements.headerProfileButton?.setAttribute("aria-expanded", "false");
    openGlobalSearch();
  });
  const all = document.createElement("button");
  all.type = "button";
  all.className = "profile-action";
  all.textContent = "Все вложения";
  all.addEventListener("click", () => {
    popover.hidden = true;
    elements.headerProfileButton?.setAttribute("aria-expanded", "false");
    openMediaPanel("all");
  });
  const exportText = document.createElement("button");
  exportText.type = "button";
  exportText.className = "profile-action";
  exportText.textContent = "Экспорт в текст";
  exportText.addEventListener("click", () => {
    popover.hidden = true;
    elements.headerProfileButton?.setAttribute("aria-expanded", "false");
    exportActiveChat();
  });
  const bookmarks = document.createElement("button");
  bookmarks.type = "button";
  bookmarks.className = "profile-action";
  bookmarks.textContent = chat.bookmarkCount ? `Избранное (${chat.bookmarkCount})` : "Избранное";
  bookmarks.disabled = !chat.bookmarkCount;
  bookmarks.addEventListener("click", () => {
    popover.hidden = true;
    elements.headerProfileButton?.setAttribute("aria-expanded", "false");
    elements.searchBookmarks.checked = true;
    openGlobalSearch();
  });
  actions.append(search, all, bookmarks, exportText);
  popover.append(actions);
}

async function clearArchive() {
  if (!state.chats.length) return;
  let confirmed = false;
  if (window.telegramArchive?.confirmAction) {
    try {
      confirmed = await window.telegramArchive.confirmAction({
        type: "warning",
        message: t("Закрыть все открытые чаты?"),
        detail: t("Файлы на компьютере не будут удалены. Список открытых чатов очистится, недавние папки останутся."),
        confirmLabel: t("Закрыть чаты"),
        cancelLabel: t("Отмена")
      });
    } catch {
      confirmed = window.confirm(t("Закрыть все открытые чаты? Файлы на компьютере не будут удалены."));
    }
  } else {
    confirmed = window.confirm(t("Закрыть все открытые чаты? Файлы на компьютере не будут удалены."));
  }
  if (!confirmed) return;
  closeViewer();
  stopAllMediaPlayback();
  window.telegramArchive?.resetOpenArchives?.().catch(() => {});
  disposeObjectUrls();
  state.chats = [];
  state.activeChatKey = null;
  state.archiveName = "";
  state.archiveId = null;
  state.fileByPath = new Map();
  state.fileByName = new Map();
  state.mediaIndexEntries = [];
  state.windowStart = 0;
  state.windowEnd = 0;
  state.searchOpen = false;
  state.searchQuery = "";
  state.searchMatches = [];
  state.searchResultIndex = -1;
  state.jumpMessageId = "";
  state.jumpMessageIndex = -1;
  state.unreadStartIndex = -1;
  state.mediaVisible = [];
  state.mediaRows = [];
  state.mediaRowsSource = null;
  state.mediaRowOffsets = [];
  elements.chatSearch.value = "";
  elements.chatSearch.disabled = true;
  elements.chatInfoPopover.hidden = true;
  hideMiniPlayer();
  elements.archiveSummary.hidden = true;
  elements.conversationHeader.hidden = true;
  elements.globalSearchBar.hidden = true;
  elements.searchPanel.hidden = true;
  elements.mediaView.hidden = true;
  elements.threadView.hidden = true;
  elements.welcomeScreen.hidden = false;
  elements.menuClear.disabled = true;
  elements.menuExportChat.disabled = true;
  elements.menuExportHtml.disabled = true;
  elements.menuExportPdf.disabled = true;
  elements.menuExportAll.disabled = true;
  elements.menuExportAllFiles.disabled = true;
  elements.appShell.classList.remove("show-conversation");
  elements.chatList.replaceChildren(elements.sidebarEmpty);
  elements.sidebarEmpty.hidden = false;
  elements.menuPopover.hidden = true;
  renderWelcomeRecents();
  showToast("Архив закрыт. Исходные файлы не изменены.");
}

elements.menuButton.addEventListener("click", () => {
  elements.menuPopover.hidden = !elements.menuPopover.hidden;
});
elements.menuOpenFolder.addEventListener("click", chooseFolder);
elements.menuOpenFiles.addEventListener("click", openHtmlInput);
elements.menuExportChat.addEventListener("click", () => {
  elements.menuPopover.hidden = true;
  exportActiveChat();
});
elements.menuExportHtml.addEventListener("click", () => {
  elements.menuPopover.hidden = true;
  exportChatHtml();
});
elements.menuExportPdf.addEventListener("click", () => {
  elements.menuPopover.hidden = true;
  exportChatPdf();
});
elements.menuExportAll.addEventListener("click", () => {
  elements.menuPopover.hidden = true;
  exportAllChats();
});
elements.menuExportAllFiles.addEventListener("click", () => {
  elements.menuPopover.hidden = true;
  exportAllChatsWithAttachments();
});
elements.menuClear.addEventListener("click", clearArchive);
elements.menuClearCache.hidden = !window.telegramArchive?.clearParseCache;
elements.autoOpenToggle.hidden = !window.telegramArchive?.setAutoOpenLast;
elements.autoOpenToggle.addEventListener("click", async () => {
  if (!window.telegramArchive?.setAutoOpenLast) return;
  const next = elements.autoOpenToggle.getAttribute("aria-pressed") !== "true";
  applyAutoOpenSetting(next);
  try {
    await window.telegramArchive.setAutoOpenLast(next);
  } catch (error) {
    applyAutoOpenSetting(!next);
    showToast(error.message || "Не удалось сохранить настройку.", "error");
  }
});
elements.languageToggle.addEventListener("click", () => {
  changeUiLanguage(uiIsEnglish() ? "ru" : "en");
});
elements.menuUninstall.addEventListener("click", async () => {
  elements.menuPopover.hidden = true;
  try {
    await window.telegramArchive?.uninstallApp();
  } catch (error) {
    showToast(error.message || "Не удалось запустить удаление приложения.", "error");
  }
});
elements.themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
elements.menuClearCache.addEventListener("click", async () => {
  if (!window.telegramArchive?.clearParseCache) return;
  elements.menuPopover.hidden = true;
  let confirmed = false;
  if (window.telegramArchive.confirmAction) {
    try {
      confirmed = await window.telegramArchive.confirmAction({
        type: "question",
        message: t("Очистить кэш разбора архивов?"),
        detail: t("Следующее открытие чатов будет медленнее: архивы потребуется разобрать заново. Исходные файлы экспорта не затрагиваются."),
        confirmLabel: t("Очистить кэш"),
        cancelLabel: t("Отмена")
      });
    } catch {
      confirmed = window.confirm(t("Очистить кэш разбора архивов?"));
    }
  } else {
    confirmed = window.confirm(t("Очистить кэш разбора архивов?"));
  }
  if (!confirmed) return;
  try {
    const result = await window.telegramArchive.clearParseCache();
    showToast(`Кэш разбора очищен: ${formatCount(result.files, "файл", "файла", "файлов")}.`);
  } catch (error) {
    showToast(error.message || "Не удалось очистить кэш разбора.", "error");
  }
});
elements.welcomeOpenFolder.addEventListener("click", chooseFolder);
elements.sidebarOpenFolder.addEventListener("click", chooseFolder);
elements.changeFolderButton.addEventListener("click", chooseFolder);
elements.welcomeOpenFiles.addEventListener("click", openHtmlInput);
elements.searchToggle.addEventListener("click", openGlobalSearch);
elements.closeSearch.addEventListener("click", closeGlobalSearch);
elements.closeMedia.addEventListener("click", closeMediaPanel);
elements.searchPrevious.addEventListener("click", () => navigateSearchResult(-1));
elements.searchNext.addEventListener("click", () => navigateSearchResult(1));
elements.searchResultsToggle.addEventListener("click", toggleSearchResults);
elements.backToChats.addEventListener("click", () => elements.appShell.classList.remove("show-conversation"));
elements.headerProfileButton.addEventListener("click", updateChatInfo);
elements.scrollToBottom.addEventListener("click", scrollToLatestMessage);
elements.messageScroller.addEventListener("scroll", handleMessageScrollerScroll, { passive: true });
window.addEventListener("resize", () => {
  if (!state.activeChatKey) return;
  elements.appShell.classList.toggle("show-conversation", window.matchMedia("(max-width: 580px)").matches);
  if (!elements.mediaView.hidden) renderMediaVirtual();
  if (!elements.datePickerPopover.hidden) positionDatePicker();
  const viewerRound = elements.viewerStage.querySelector(".round-player.is-large");
  if (viewerRound) fitViewerRound(viewerRound);
});
document.addEventListener("scroll", (event) => {
  if (elements.datePickerPopover.hidden) return;
  if (elements.datePickerPopover.contains(event.target)) return;
  requestAnimationFrame(positionDatePicker);
}, true);

elements.searchScope.addEventListener("change", () => {
  state.searchResultIndex = -1;
  elements.searchPanel.hidden = false;
  elements.threadView.hidden = true;
  elements.mediaView.hidden = true;
  updateSearchSenderOptions();
  renderSearchResults(elements.messageSearchInput.value);
});
for (const filter of [elements.searchSender, elements.searchDateFrom, elements.searchDateTo, elements.searchAttachmentType, elements.searchMediaOnly, elements.searchBookmarks, elements.searchSort]) {
  filter.addEventListener("change", () => {
    state.searchResultIndex = -1;
    renderSearchResults(elements.messageSearchInput.value);
  });
}
for (const input of [elements.searchDateFrom, elements.searchDateTo, elements.mediaDateFrom, elements.mediaDateTo]) {
  input.addEventListener("click", () => openDatePicker(input));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
      event.preventDefault();
      openDatePicker(input);
    }
  });
  document.querySelector(`[data-date-target="${input.id}"]`)?.addEventListener("click", () => openDatePicker(input));
}
elements.datePickerPrevious.addEventListener("click", () => moveDatePickerMonth(-1));
elements.datePickerNext.addEventListener("click", () => moveDatePickerMonth(1));
elements.datePickerToday.addEventListener("click", () => selectDateFromPicker(dateToIso(new Date())));
elements.datePickerClear.addEventListener("click", clearDateFromPicker);

elements.mediaTabs.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-media-type]");
  if (!tab) return;
  state.mediaFilter = tab.dataset.mediaType || "all";
  updateMediaPanel(true);
});
for (const filter of [elements.mediaSender, elements.mediaDateFrom, elements.mediaDateTo, elements.mediaAllChats]) {
  filter.addEventListener("change", () => updateMediaPanel(true));
}
elements.mediaSearchInput.addEventListener("input", () => {
  window.clearTimeout(mediaSearchTimer);
  mediaSearchTimer = window.setTimeout(() => updateMediaPanel(true), 80);
});
elements.mediaResults.addEventListener("scroll", renderMediaVirtual, { passive: true });
elements.mediaResults.addEventListener("wheel", (event) => {
  if (event.ctrlKey) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? elements.mediaResults.clientHeight : 1;
  const delta = event.deltaY * unit;
  if (!delta) return;
  event.preventDefault();
  elements.mediaResults.scrollTop += delta;
}, { passive: false });
elements.searchResults.addEventListener("wheel", (event) => {
  if (event.ctrlKey) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? elements.searchResults.clientHeight : 1;
  const delta = event.deltaY * unit;
  if (!delta) return;
  event.preventDefault();
  elements.searchResults.scrollTop += delta;
}, { passive: false });
if (typeof ResizeObserver !== "undefined") {
  new ResizeObserver(() => {
    if (!elements.mediaView.hidden) renderMediaVirtual();
  }).observe(elements.mediaResults);
}

elements.viewerClose.addEventListener("click", closeViewer);
elements.viewerPrevious.addEventListener("click", () => stepViewer(-1));
elements.viewerNext.addEventListener("click", () => stepViewer(1));
elements.viewerZoomOut.addEventListener("click", () => updateViewerZoom(-0.25));
elements.viewerZoomIn.addEventListener("click", () => updateViewerZoom(0.25));
elements.viewerOpenFile.addEventListener("click", openViewerFile);
elements.viewerSaveCopy.addEventListener("click", saveViewerCopy);
elements.viewerJump.addEventListener("click", () => jumpToMessage(state.viewerItems[state.viewerIndex]));
elements.viewerOverlay.addEventListener("pointerdown", (event) => {
  showViewerChrome();
  if (event.target === elements.viewerOverlay) closeViewer();
});
elements.viewerOverlay.addEventListener("pointermove", showViewerChrome, { passive: true });
elements.viewerOverlay.addEventListener("wheel", showViewerChrome, { passive: true });
elements.viewerStage.addEventListener("wheel", (event) => {
  if (!elements.viewerStage.querySelector(".viewer-image")) return;
  event.preventDefault();
  updateViewerZoom(event.deltaY < 0 ? 0.1 : -0.1);
}, { passive: false });

elements.miniPlay.addEventListener("click", () => {
  if (!miniSession) return;
  if (miniSession.isPlaying()) miniSession.pause();
  else miniSession.play();
});
elements.miniPrevious.addEventListener("click", () => stepMiniPlayback(-1));
elements.miniNext.addEventListener("click", () => stepMiniPlayback(1));
elements.miniMute.addEventListener("click", () => {
  if (!miniSession) return;
  const element = miniSession.element;
  if (element.muted || element.volume === 0) {
    element.muted = false;
    if (element.volume === 0) element.volume = 0.7;
  } else {
    element.muted = true;
  }
  syncMiniPlayer();
});
elements.miniVolumeRange.addEventListener("input", () => {
  if (!miniSession) return;
  const value = Number(elements.miniVolumeRange.value) / 100;
  miniSession.element.volume = value;
  miniSession.element.muted = value === 0;
  syncMiniPlayer();
});
elements.miniMute.parentElement.addEventListener("wheel", (event) => {
  if (!miniSession) return;
  event.preventDefault();
  const step = event.deltaY < 0 ? 0.05 : -0.05;
  const element = miniSession.element;
  element.muted = false;
  element.volume = Math.min(1, Math.max(0, (element.volume || 0) + step));
  if (element.volume === 0) element.muted = true;
  syncMiniPlayer();
}, { passive: false });
elements.miniSpeed.addEventListener("click", () => {
  if (!miniSession) return;
  const rates = [1, 1.5, 2];
  const current = rates.findIndex((rate) => Math.abs(rate - (miniSession.element.playbackRate || 1)) < 0.01);
  const next = rates[(current + 1) % rates.length] || 1;
  miniSession.setRate(next);
  syncMiniPlayer();
});
elements.miniClose.addEventListener("click", () => {
  miniSession?.stop();
  hideMiniPlayer();
});
elements.miniTitle.addEventListener("click", () => {
  if (!miniSession) return;
  const entry = miniSession.entry;
  const wasPlaying = miniSession.isPlaying();
  const startAt = miniSession.element.currentTime;
  miniSession.stop();
  hideMiniPlayer();
  jumpToMessage(entry);
  if (wasPlaying) {
    requestAnimationFrame(() => requestAnimationFrame(() => startMiniPlayback(entry, { startAt })));
  }
});

elements.folderInput.addEventListener("change", async (event) => {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;
  const entries = files.map((file) => ({
    file,
    path: file.webkitRelativePath || file.name
  }));
  const firstPath = entries[0].path;
  const folderName = firstPath.includes("/") ? firstPath.split("/")[0] : "Выбранная папка";
  try {
    await loadArchive(entries, folderName);
  } catch (error) {
    setLoading(false);
    showToast(error.message || "Не удалось открыть архив.", "error");
  }
});

elements.htmlInput.addEventListener("change", async (event) => {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;
  const entries = files.map((file) => ({ file, path: file.webkitRelativePath || file.name }));
  try {
    await loadArchive(entries, files.length === 1 ? files[0].name : `Выбрано файлов: ${files.length}`);
  } catch (error) {
    setLoading(false);
    showToast(error.message || "Не удалось открыть HTML-файлы.", "error");
  }
});

elements.chatSearch.addEventListener("input", () => {
  window.clearTimeout(chatSearchTimer);
  chatSearchTimer = window.setTimeout(renderChats, 70);
});
elements.messageSearchInput.addEventListener("input", () => {
  state.searchResultIndex = -1;
  elements.searchPanel.hidden = false;
  elements.threadView.hidden = true;
  elements.mediaView.hidden = true;
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => renderSearchResults(elements.messageSearchInput.value), 90);
});

function readDroppedFileEntry(entry, path) {
  return new Promise((resolve, reject) => {
    entry.file((file) => resolve({ file, path }), reject);
  });
}

async function readDroppedDirectoryEntry(entry, prefix = "") {
  const reader = entry.createReader();
  const childEntries = [];
  while (true) {
    const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
    if (!batch.length) break;
    childEntries.push(...batch);
  }
  const result = [];
  for (const child of childEntries) {
    const childPath = prefix ? `${prefix}/${child.name}` : child.name;
    if (child.isDirectory) {
      const nested = await readDroppedDirectoryEntry(child, childPath);
      for (const file of nested) result.push(file);
    }
    else if (child.isFile) result.push(await readDroppedFileEntry(child, childPath));
  }
  return result;
}

async function handleDrop(event) {
  event.preventDefault();
  elements.appShell.classList.remove("is-drop-target");
  if (window.telegramArchive) {
    const file = Array.from(event.dataTransfer?.files || [])[0];
    if (!file) {
      showToast("Перетащите папку с HTML-экспортом Telegram.", "error");
      return;
    }
    setLoading(true, "Открываю перетащенную папку…", "Проверяю локальный экспорт");
    try {
      const payload = await window.telegramArchive.openDroppedFolder(file);
      if (payload) applyArchivePayload(payload);
      else {
        setLoading(false);
        showToast("Не удалось определить перетащенную папку.", "error");
      }
    } catch (error) {
      setLoading(false);
      showToast(error.message || "Не удалось открыть перетащенную папку.", "error");
    }
    return;
  }

  const items = Array.from(event.dataTransfer?.items || []);
  const entries = [];
  try {
    for (const item of items) {
      const entry = item.webkitGetAsEntry?.();
      if (entry?.isDirectory) {
        const nested = await readDroppedDirectoryEntry(entry);
        for (const file of nested) entries.push(file);
      } else if (entry?.isFile) {
        entries.push(await readDroppedFileEntry(entry, entry.name));
      } else {
        const file = item.getAsFile?.();
        if (file) entries.push({ file, path: file.name });
      }
    }
  } catch (error) {
    showToast(error.message || "Не удалось прочитать перетащенную папку.", "error");
    return;
  }
  if (!entries.length) {
    showToast("Не удалось прочитать перетащенную папку. Выберите её через кнопку «Открыть папку».", "error");
    return;
  }
  const firstPath = entries[0].path;
  const folderName = firstPath.includes("/") ? firstPath.split("/")[0] : "Перетащенная папка";
  try {
    await loadArchive(entries, folderName);
  } catch (error) {
    setLoading(false);
    showToast(error.message || "Не удалось прочитать перетащенный экспорт.", "error");
  }
}

document.addEventListener("dragenter", (event) => {
  if (!Array.from(event.dataTransfer?.types || []).includes("Files")) return;
  event.preventDefault();
  elements.appShell.classList.add("is-drop-target");
});
document.addEventListener("dragover", (event) => {
  if (!Array.from(event.dataTransfer?.types || []).includes("Files")) return;
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
});
document.addEventListener("dragleave", (event) => {
  if (event.relatedTarget && document.documentElement.contains(event.relatedTarget)) return;
  elements.appShell.classList.remove("is-drop-target");
});
document.addEventListener("drop", handleDrop);

document.addEventListener("pointerdown", (event) => {
  if (!elements.menuPopover.hidden && !elements.menuPopover.contains(event.target) && !elements.menuButton.contains(event.target)) {
    elements.menuPopover.hidden = true;
  }
  if (!elements.chatInfoPopover.hidden && !elements.chatInfoPopover.contains(event.target) && !elements.headerProfileButton.contains(event.target)) {
    elements.chatInfoPopover.hidden = true;
    elements.headerProfileButton.setAttribute("aria-expanded", "false");
  }
  if (!elements.datePickerPopover.hidden
    && !elements.datePickerPopover.contains(event.target)
    && !event.target.closest(".date-picker-trigger")
    && event.target !== datePickerTarget) {
    closeDatePicker();
  }
});

document.addEventListener("keydown", (event) => {
  const modifier = event.ctrlKey || event.metaKey;
  if (modifier && event.key.toLowerCase() === "o" && !window.telegramArchive) {
    event.preventDefault();
    chooseFolder();
    return;
  }
  if (modifier && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (state.chats.length) {
      elements.chatSearch.focus();
      elements.chatSearch.select();
    }
    return;
  }
  if (modifier && event.key.toLowerCase() === "f") {
    event.preventDefault();
    openGlobalSearch();
    return;
  }
  if (modifier && event.key.toLowerCase() === "e" && !window.telegramArchive) {
    event.preventDefault();
    exportActiveChat();
    return;
  }
  if (state.searchOpen && document.activeElement === elements.messageSearchInput && event.key === "Enter") {
    event.preventDefault();
    navigateSearchResult(event.shiftKey ? -1 : 1);
    return;
  }
  if (!elements.viewerOverlay.hidden) {
    showViewerChrome();
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepViewer(-1);
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepViewer(1);
      return;
    }
  }
  if (event.key === "Escape") {
    if (!elements.datePickerPopover.hidden) closeDatePicker(true);
    else if (!elements.viewerOverlay.hidden) closeViewer();
    else if (!elements.menuPopover.hidden) elements.menuPopover.hidden = true;
    else if (!elements.chatInfoPopover.hidden) elements.chatInfoPopover.hidden = true;
    else if (state.searchOpen) closeGlobalSearch();
    else if (!elements.mediaView.hidden) toggleMediaPanel();
    else if (!elements.miniPlayer.hidden) elements.miniClose.click();
  }
});

if (window.telegramArchive) {
  window.telegramArchive.onOpenFolderRequest(chooseFolder);
  window.telegramArchive.onRecentStart((name) => {
    setLoading(true, "Открываю недавнюю папку…", name);
  });
  window.telegramArchive.onOpenRecent((payload) => {
    if (payload) applyArchivePayload(payload);
  });
  window.telegramArchive.onOpenError((message) => {
    setLoading(false);
    showToast(message, "error");
  });
  window.telegramArchive.onThemeToggleRequest(() => elements.themeToggle.click());
  window.telegramArchive.onExportChatRequest?.(exportActiveChat);
  window.telegramArchive.onExportChatHtmlRequest?.(exportChatHtml);
  window.telegramArchive.onExportChatPdfRequest?.(exportChatPdf);
  window.telegramArchive.onExportAllChatsRequest?.(exportAllChats);
  window.telegramArchive.onExportAllChatsWithAttachmentsRequest?.(exportAllChatsWithAttachments);
  window.telegramArchive.onSettingsChanged?.((settings) => applyAutoOpenSetting(Boolean(settings?.autoOpenLast)));
  window.telegramArchive.onLanguageChanged?.((language) => changeUiLanguage(language, false));
  window.telegramArchive.onProgress((progress) => {
    if (elements.loadingScreen.hidden) return;
    elements.loadingDetail.textContent = `Обработано HTML-файлов: ${progress.complete.toLocaleString("ru-RU")} из ${progress.total.toLocaleString("ru-RU")}`;
  });
  window.telegramArchive.onClearArchiveRequest(clearArchive);
  window.telegramArchive.onRecentsCleared?.(() => refreshRecentFolders());
  window.telegramArchive.getAppInfo?.().then((info) => {
    elements.menuUninstall.hidden = !(info?.packaged && info.platform === "win32");
  }).catch(() => {
    elements.menuUninstall.hidden = true;
  });
}

let storedTheme = "light";
try {
  storedTheme = localStorage.getItem("telegram-archive-theme") || "light";
} catch {
  // Use the light theme if local storage is unavailable.
}
applyTheme(storedTheme, false);
updateLanguageButton();
loadAppSettings();
refreshRecentFolders();
window.addEventListener("beforeunload", () => {
  window.clearTimeout(positionStoreTimer);
  rememberChatPosition();
  disposeObjectUrls();
});

window.addEventListener("error", (event) => {
  if (!event?.message) return;
  window.telegramArchive?.log?.("error", `${event.message} @ ${event.filename || ""}:${event.lineno || 0}:${event.colno || 0}`);
});

window.addEventListener("unhandledrejection", (event) => {
  const reason = event?.reason;
  window.telegramArchive?.log?.("error", `Необработанный Promise: ${reason?.stack || reason || "неизвестная ошибка"}`);
});
