"use strict";

const UI_LANGUAGE_KEY = "telegram-archive-language";

const EN_UI = {
  "0 чатов": "0 chats",
  "Архив": "Archive",
  "Архив переписок — Telegram": "Chat Archive — Telegram",
  "Архив чатов": "Chat archive",
  "Аудио": "Audio",
  "В этом чате": "In this chat",
  "Ваши файлы не покидают компьютер": "Your files never leave this computer",
  "Вернуться к чату": "Back to chat",
  "Видео": "Video",
  "Вложение": "Attachment",
  "Во всех чатах": "In all chats",
  "Воспроизвести": "Play",
  "Вс": "Sun",
  "Всё": "All",
  "Все отправители": "All senders",
  "Все чаты": "All chats",
  "Вт": "Tue",
  "Выбрать дату": "Choose date",
  "Выбрать дату начала поиска": "Choose search start date",
  "Выбрать дату окончания поиска": "Choose search end date",
  "Выбрать другую папку": "Choose another folder",
  "Выбрать конечную дату медиа": "Choose media end date",
  "Выбрать начальную дату медиа": "Choose media start date",
  "Выбрать HTML-файлы": "Choose HTML files",
  "Выбрать HTML-файлы…": "Choose HTML files…",
  "выкл": "off",
  "вкл": "on",
  "Выключить звук": "Mute",
  "Голосовые": "Voice",
  "Громкость": "Volume",
  "Дата начала поиска": "Search start date",
  "Дата окончания поиска": "Search end date",
  "дата:2024-05": "date:2024-05",
  "есть:видео": "has:video",
  "есть:фото": "has:photo",
  "Закрыть": "Close",
  "Закрыть (Esc)": "Close (Esc)",
  "Закрыть все чаты": "Close all chats",
  "Закрыть все открытые чаты?": "Close all open chats?",
  "Файлы на компьютере не будут удалены. Список открытых чатов очистится, недавние папки останутся.": "Files on the computer will not be deleted. The list of open chats will be cleared; recent folders will remain.",
  "Закрыть чаты": "Close chats",
  "Закрыть все открытые чаты? Файлы на компьютере не будут удалены.": "Close all open chats? Files on the computer will not be deleted.",
  "Очистить кэш разбора архивов?": "Clear the archive parse cache?",
  "Следующее открытие чатов будет медленнее: архивы потребуется разобрать заново. Исходные файлы экспорта не затрагиваются.": "Reopening chats will be slower because archives must be parsed again. Source export files are not affected.",
  "Очистить кэш": "Clear cache",
  "Отмена": "Cancel",
  "Закрыть плеер": "Close player",
  "Закрыть поиск": "Close search",
  "Закрыть просмотр": "Close viewer",
  "Информация о чате": "Chat information",
  "К последнему": "To latest",
  "К последнему сообщению": "To the latest message",
  "К чату": "To chat",
  "Личный архив переписок": "Personal chat archive",
  "Локальная обработка": "Local processing",
  "Любая дата": "Any date",
  "Любой тип": "Any type",
  "Медиа по дату": "Media to date",
  "Медиа с даты": "Media from date",
  "Меню": "Menu",
  "Назад к чатам": "Back to chats",
  "Настройки": "Settings",
  "Недавние": "Recent",
  "Недавние папки": "Recent folders",
  "Ничего не уходит в сеть": "Nothing goes online",
  "Область поиска": "Search scope",
  "Общие медиа": "Shared media",
  "Общие медиа чата": "Shared chat media",
  "остались у вас.": "you still have.",
  "от:Анна": "from:Anna",
  "Откройте папку с экспортом Telegram Desktop": "Open a Telegram Desktop export folder",
  "Откройте папку с экспортом Telegram Desktop. Чтение, поиск и вложения работают без интернета и без учётной записи.": "Open a Telegram Desktop export folder. Reading, search and attachments work without the internet and without an account.",
  "Открывать последний архив": "Open the last archive",
  "Открываю архив…": "Opening archive…",
  "Открыть": "Open",
  "Открыть меню": "Open menu",
  "Открыть папку": "Open folder",
  "Открыть папку…": "Open folder…",
  "Отправитель": "Sender",
  "офлайн": "offline",
  "Очистить": "Clear",
  "Очистить кэш разбора": "Clear parse cache",
  "Папка с экспортом": "Export folder",
  "Перейти к сообщению": "Go to message",
  "Перейти к дате": "Go to date",
  "Последнее сообщение": "Last message",
  "Архивная переписка": "Archived conversation",
  "Реакции на сообщение": "Reactions to message",
  "Скопировать текст сообщения": "Copy message text",
  "Скопировать текст": "Copy text",
  "Очистить недавние": "Clear recent",
  "Язык интерфейса": "Interface language",
  "Фотографии": "Photos",
  "Загружено:": "Loaded:",
  "Открыто всего:": "Open in total:",
  "Пропущено повреждённых страниц:": "Damaged pages skipped:",
  "и": "and",
  "На весь экран": "Full screen",
  "Картинка в картинке": "Picture in picture",
  "Перемотка видео": "Video seek",
  "Воспроизвести видео": "Play video",
  "Пауза": "Pause",
  "Включить звук": "Unmute",
  "Воспроизвести голосовое сообщение": "Play voice message",
  "Пауза голосового сообщения": "Pause voice message",
  "Воспроизвести видео-кружок": "Play video message",
  "Пауза видео-кружка": "Pause video message",
  "Перемотка по кольцу": "Ring seek",
  "Закрыть просмотр": "Close viewer",
  "переписки Telegram": "Telegram conversations",
  "Переписки, которые": "The conversations",
  "Плеер голосовых и видео-кружков": "Voice and video message player",
  "Пн": "Mon",
  "По": "Tu",
  "По дату": "To date",
  "По релевантности": "By relevance",
  "Подсказка:": "Hint:",
  "Поиск по медиа": "Search media",
  "Поиск по сообщениям": "Search messages",
  "Поиск по текущему чату": "Search this chat",
  "Поиск чатов": "Search chats",
  "Пока пусто": "Nothing here yet",
  "Показать результаты": "Show results",
  "Показать результаты поиска": "Show search results",
  "Предыдущее": "Previous",
  "Предыдущее (←)": "Previous (←)",
  "Предыдущее медиа": "Previous media",
  "Предыдущий месяц": "Previous month",
  "Предыдущий результат": "Previous result",
  "Предыдущий результат (Shift+Enter)": "Previous result (Shift+Enter)",
  "Просмотр вложения": "Attachment viewer",
  "Пт": "Fri",
  "Результаты": "Results",
  "С": "From",
  "С даты": "From date",
  "Сб": "Sat",
  "Сегодня": "Today",
  "Вчера": "Yesterday",
  "Скорость": "Speed",
  "Скорость воспроизведения": "Playback speed",
  "Следующее": "Next",
  "Следующее (→)": "Next (→)",
  "Следующее медиа": "Next media",
  "Следующий месяц": "Next month",
  "Следующий результат": "Next result",
  "Следующий результат (Enter)": "Next result (Enter)",
  "Сначала новые": "Newest first",
  "Сообщения чата": "Chat messages",
  "Сортировка": "Sorting",
  "Сохранить копию": "Save copy",
  "Список чатов": "Chat list",
  "Ср": "Wed",
  "Ссылки": "Links",
  "Тёмная тема": "Dark theme",
  "Светлая тема": "Light theme",
  "Тип вложений": "Attachment type",
  "Только избранные": "Bookmarked only",
  "Только с медиа": "With attachments only",
  "Увеличить": "Zoom in",
  "Удалить приложение…": "Uninstall application…",
  "Уменьшить": "Zoom out",
  "Файлы": "Files",
  "Файлы не покидают компьютер": "Files never leave this computer",
  "Файлы остаются здесь": "Files stay here",
  "Фильтр по отправителю": "Filter by sender",
  "Фото": "Photo",
  "Файл": "File",
  "Читаю HTML-файлы на этом устройстве": "Reading HTML files on this device",
  "Чт": "Thu",
  "Экспортировать все чаты…": "Export all chats…",
  "Экспортировать все чаты с вложениями…": "Export all chats with attachments…",
  "Экспортировать чат в текст…": "Export chat as text…",
  "Экспортировать чат в HTML…": "Export chat as HTML…",
  "Экспортировать чат в PDF…": "Export chat as PDF…",
  "GIF и стикеры": "GIF & stickers",
  "HTML-файлы экспорта": "Export HTML files",
  "Аудиофайлы": "Audio files",
  "Голосовые сообщения": "Voice messages",
  "Поиск в чате": "Search in chat",
  "Все вложения": "All attachments",
  "Избранное": "Bookmarks",
  "Экспорт в текст": "Export as text",
  "Анимированный стикер": "Animated sticker",
  "Стикер": "Sticker",
  "Кружок": "Video message",
  "Голосовое": "Voice message",
  "Файл отсутствует в экспорте": "File is missing from the export",
  "Стикер недоступен": "Sticker unavailable",
  "Найдите нужное сообщение": "Find the message you need",
  "Поиск по переписке": "Search conversations",
  "Введите слово или фразу или выберите дату, отправителя либо тип вложения. Можно писать от:Анна, дата:2024-05, есть:фото.": "Enter a word or phrase, or choose a date, sender or attachment type. You can type from:Anna, date:2024-05, has:photo.",
  "Ничего не найдено": "Nothing found",
  "Совпадений нет": "No matches",
  "Попробуйте другое слово или проверьте раскладку клавиатуры.": "Try another word or check your keyboard layout.",
  "Измените тип медиа, отправителя, дату или поисковый запрос.": "Change the media type, sender, date or search query.",
  "К последнему сообщению": "To the latest message",
  "Архивная переписка": "Archived conversation",
  "Открытые чаты": "Open chats",
  "Новые сообщения": "New messages",
  "Добавить в закладки": "Add to bookmarks",
  "Убрать из закладок": "Remove from bookmarks",
  "Сообщение добавлено в закладки.": "Message added to bookmarks.",
  "Сообщение удалено из закладок.": "Message removed from bookmarks.",
  "Ссылка скопирована. Внешние страницы не открываются в архиве.": "Link copied. External pages do not open inside the archive.",
  "Ссылка скопирована. Внешние страницы не открываются.": "Link copied. External pages do not open.",
  "Текст сообщения скопирован": "Message text copied",
  "Копия сохранена. Исходный экспорт не изменён.": "Copy saved. The source export was not changed.",
  "Текстовая копия чата сохранена.": "Text copy of the chat saved.",
  "HTML-копия чата сохранена.": "HTML copy of the chat saved.",
  "PDF-копия чата сохранена.": "PDF copy of the chat saved.",
  "Не удалось скопировать ссылку.": "Could not copy the link.",
  "Не удалось сохранить копию.": "Could not save the copy.",
  "Не удалось сохранить текстовую копию чата.": "Could not save the text copy of the chat.",
  "Не удалось сохранить HTML-копию чата.": "Could not save the HTML copy of the chat.",
  "Не удалось сохранить PDF-копию чата.": "Could not save the PDF copy of the chat.",
  "Сначала откройте чат, который нужно выгрузить.": "Open the chat you want to export first.",
  "PDF-экспорт доступен в настольном приложении.": "PDF export is available in the desktop application.",
  "Нет открытых чатов для выгрузки.": "There are no open chats to export.",
  "Не удалось выполнить пакетную выгрузку.": "Could not complete the batch export.",
  "Не удалось сохранить настройку.": "Could not save the setting.",
  "Кэш разбора очищен": "Parse cache cleared",
  "Не удалось очистить кэш разбора.": "Could not clear the parse cache.",
  "Архив закрыт. Исходные файлы не изменены.": "Archive closed. Source files were not changed.",
  "Исходное сообщение не найдено в загруженных частях экспорта.": "The original message was not found in the loaded export parts.",
  "Файл отсутствует, повреждён или не поддерживается системой.": "The file is missing, damaged or unsupported by the system.",
  "Сообщение без текста": "Message without text",
  "Событие чата": "Chat event",
  "Без отправителя": "Unknown sender",
  "Вы": "You",
  "в": "at",
  "нет файла в экспорте": "file is missing from the export",
  "Неизвестный отправитель": "Unknown sender",
  "Дата неизвестна": "Unknown date",
  "Размер не указан": "Size not specified",
  "Открыть вложение": "Open attachment",
  "Открыть видео": "Open video",
  "Открыть стикер": "Open sticker",
  "Ответ на": "Reply to",
  "Переслано": "Forwarded",
  "Реакции:": "Reactions:",
  "Ссылка:": "Link:",
  "Чат:": "Chat:",
  "Архив:": "Archive:",
  "Сообщений:": "Messages:",
  "Выгружено:": "Exported:",
  "Архив переписок — текстовая выгрузка": "Chat Archive — text export",
  "О программе": "About",
  "Помощь": "Help",
  "Файл": "File",
  "Правка": "Edit",
  "Вид": "View",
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
  "Инструменты разработчика": "Developer tools",
  "Открыть журнал ошибок": "Open error log",
  "Очистить кэш разбора…": "Clear parse cache…",
  "Закрыть окно": "Close window",
  "Выход": "Quit",
  "Удалить приложение": "Uninstall application",
  "Открыть папку с чатом…": "Open chat folder…",
  "Закрыть все чаты": "Close all chats"
};

const EN_PATTERNS = [
  [/^Найдено (.+)$/, (match, rest) => `Found ${rest}`],
  [/^Новых сообщений: (\d+)\.$/, (match, count) => `New messages: ${count}.`],
  [/^Избранное \((\d+)\)$/, (match, count) => `Bookmarks (${count})`],
  [/^Общие медиа · все чаты$/, () => "Shared media · all chats"],
  [/^Общие медиа · (.+)$/, (match, name) => `Shared media · ${name}`],
  [/^Общие медиа · (.+)$/, (match, name) => `Shared media · ${name}`],
  [/^во всех чатах · (\d+) (.+)$/, (match, count, noun) => `in all chats · ${count} ${noun}`],
  [/^в чате «(.+)»$/, (match, name) => `in chat “${name}”`],
  [/^Последнее сообщение (.+)$/, (match, date) => `Last message ${date}`],
  [/^Профиль: (.+)$/, (match, name) => `Profile: ${name}`],
  [/^Выгружено чатов: (\d+)\. Папка: (.+)$/, (match, count, folder) => `Chats exported: ${count}. Folder: ${folder}`],
  [/^Начата выгрузка чатов: (\d+)\.$/, (match, count) => `Chat export started: ${count}.`],
  [/^Кэш разбора очищен: (.+)$/, (match, count) => `Parse cache cleared: ${count}`],
  [/^Текстовая копия чата сохранена: (.+)$/, (match, file) => `Text copy of the chat saved: ${file}`],
  [/^HTML-копия чата сохранена: (.+)$/, (match, file) => `HTML copy of the chat saved: ${file}`],
  [/^PDF-копия чата сохранена: (.+)$/, (match, file) => `PDF copy of the chat saved: ${file}`],
  [/^Загружено: (.+)$/, (match, rest) => `Loaded: ${rest}`]
];

const COUNT_NOUNS = {
  "чат": ["chat", "chats"],
  "чата": ["chat", "chats"],
  "чатов": ["chat", "chats"],
  "сообщение": ["message", "messages"],
  "сообщения": ["message", "messages"],
  "сообщений": ["message", "messages"],
  "вложение": ["attachment", "attachments"],
  "вложения": ["attachment", "attachments"],
  "вложений": ["attachment", "attachments"],
  "элемент": ["item", "items"],
  "элемента": ["item", "items"],
  "элементов": ["item", "items"],
  "файл": ["file", "files"],
  "файла": ["file", "files"],
  "файлов": ["file", "files"],
  "страница": ["page", "pages"],
  "страницы": ["page", "pages"],
  "страниц": ["page", "pages"]
};

const UI_SKIP_SELECTOR = [
  ".message-text", ".message-reply", ".message-forwarded", ".message-sender",
  ".chat-title", ".chat-row-preview", ".preview-sender",
  ".search-result-heading", ".search-result-snippet", ".search-sender",
  ".media-card-title", ".media-card-sender", ".media-card-caption",
  ".media-file-copy", ".message-link-chip",
  ".viewer-title", ".viewer-caption", ".viewer-details", ".viewer-document-card",
  ".profile-head", ".profile-head-copy", ".recent-menu-item", ".welcome-recent",
  ".header-chat-copy strong", ".day-pill", ".message-time", ".message-reaction",
  ".media-card-image", ".tgs-sticker", ".message-sticker-media",
  ".avatar", ".service-row", ".media-missing-copy strong", ".chat-name", "[data-user-content]"
].join(",");

let uiLanguage = "ru";

try {
  const stored = localStorage.getItem(UI_LANGUAGE_KEY);
  if (stored === "en" || stored === "ru") uiLanguage = stored;
} catch {
  // Language preference is optional.
}

function uiIsEnglish() {
  return uiLanguage === "en";
}

function uiLocale() {
  return uiIsEnglish() ? "en-GB" : "ru-RU";
}

function t(value) {
  const source = String(value ?? "");
  if (!uiIsEnglish()) return source;
  return EN_UI[source] || applyEnglishPattern(source) || source;
}

function applyEnglishPattern(value) {
  for (const [pattern, replace] of EN_PATTERNS) {
    const match = value.match(pattern);
    if (match) return replace(...match);
  }
  return "";
}

function formatCountI18n(number, one, few, many) {
  const value = Number(number);
  if (!uiIsEnglish()) {
    if (!Number.isFinite(value)) return `${number}`;
    return `${value.toLocaleString("ru-RU")} ${pluralizeRu(value, one, few, many)}`;
  }
  const forms = COUNT_NOUNS[one] || COUNT_NOUNS[few] || COUNT_NOUNS[many] || [one, many];
  return `${value.toLocaleString("en-US")} ${value === 1 ? forms[0] : forms[1]}`;
}

function pluralizeRu(number, one, few, many) {
  const mod100 = number % 100;
  const mod10 = number % 10;
  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

function translateForeignText(value) {
  const source = String(value ?? "");
  if (!uiIsEnglish()) return source;
  return EN_UI[source] || applyEnglishPattern(source) || source;
}

function translateNodeText(node) {
  const raw = node.nodeValue || "";
  const trimmed = raw.trim();
  if (!trimmed) return;
  if (!uiIsEnglish()) {
    if (node._i18nOriginal !== undefined) {
      node.nodeValue = node._i18nOriginal;
      delete node._i18nOriginal;
      delete node._i18nTranslated;
    }
    return;
  }
  const translated = translateForeignText(trimmed);
  if (translated === trimmed) return;
  if (node._i18nTranslated !== raw || node._i18nOriginal === undefined) node._i18nOriginal = raw;
  const start = raw.indexOf(trimmed);
  node.nodeValue = `${raw.slice(0, start)}${translated}${raw.slice(start + trimmed.length)}`;
  node._i18nTranslated = node.nodeValue;
}

function translateAttributes(element) {
  if (!element._i18nOriginalAttrs) element._i18nOriginalAttrs = {};
  for (const attribute of ["title", "placeholder", "aria-label"]) {
    const value = element.getAttribute(attribute);
    if (!value) continue;
    if (!uiIsEnglish()) {
      if (element._i18nOriginalAttrs[attribute] !== undefined) {
        element.setAttribute(attribute, element._i18nOriginalAttrs[attribute]);
        delete element._i18nOriginalAttrs[attribute];
      }
      continue;
    }
    const translated = translateForeignText(value);
    if (translated !== value) {
      if (element._i18nOriginalAttrs[attribute] === undefined) element._i18nOriginalAttrs[attribute] = value;
      element.setAttribute(attribute, translated);
    }
  }
}

function translateUi(root = document.body) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, textarea")) return NodeFilter.FILTER_REJECT;
      if (parent.closest(UI_SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) translateNodeText(node);
  for (const element of root.querySelectorAll("*")) {
    if (element.closest(UI_SKIP_SELECTOR)) continue;
    translateAttributes(element);
  }
}

let uiObserver = null;
let uiObserverQueue = new Set();
let uiObserverFrame = 0;

function queueUiTranslation(root) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) root = root.parentElement;
  if (!root || root.nodeType !== Node.ELEMENT_NODE) return;
  uiObserverQueue.add(root);
  if (uiObserverFrame) return;
  uiObserverFrame = requestAnimationFrame(() => {
    uiObserverFrame = 0;
    const items = [...uiObserverQueue];
    uiObserverQueue.clear();
    for (const item of items) {
      if (item.isConnected) translateUi(item);
    }
  });
}

function startUiObserver() {
  if (uiObserver || !document.body) return;
  uiObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
          queueUiTranslation(node);
        }
      }
    }
  });
  uiObserver.observe(document.body, { childList: true, subtree: true });
}

function stopUiObserver() {
  uiObserver?.disconnect();
  uiObserver = null;
  uiObserverQueue.clear();
  if (uiObserverFrame) cancelAnimationFrame(uiObserverFrame);
  uiObserverFrame = 0;
}

function applyUiLanguage(language) {
  uiLanguage = language === "en" ? "en" : "ru";
  document.documentElement.lang = uiLanguage;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(UI_LANGUAGE_KEY, uiLanguage);
    } catch {
      // Preferences are optional.
    }
    document.title = t("Архив переписок — Telegram");
    if (uiIsEnglish()) {
      translateUi(document.body);
      startUiObserver();
    } else {
      stopUiObserver();
      translateUi(document.body);
    }
  }
}

if (typeof window !== "undefined") {
  window.uiLanguage = uiLanguage;
  window.t = t;
  window.uiLocale = uiLocale;
  window.formatCountI18n = formatCountI18n;
  window.translateUi = translateUi;
  window.translateText = translateForeignText;
  window.applyUiLanguage = applyUiLanguage;
  if (document.body) applyUiLanguage(uiLanguage);
}
