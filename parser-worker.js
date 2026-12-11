"use strict";

(function () {
  let htmlNamedEntities = Object.create(null);
  if (typeof require === "function" && typeof process !== "undefined" && process.versions?.node) {
    try {
      htmlNamedEntities = require("./html-entities.js");
    } catch {
      // The core Telegram entities below still work without the optional full table.
    }
  } else if (typeof importScripts === "function") {
    try {
      importScripts("html-entities.js");
      htmlNamedEntities = self.TelegramHtmlEntities || htmlNamedEntities;
    } catch {
      // Continue with the built-in entity subset if the worker is hosted from file://.
    }
  }

  const VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  const SKIP_TAGS = new Set(["script", "style", "iframe", "object", "embed", "svg", "math", "template"]);
  const BLOCK_TAGS = new Set(["div", "p", "li", "ul", "ol", "blockquote", "pre", "section", "article"]);
  const NAMED_ENTITIES = {
    amp: "&", apos: "'", bull: "•", copy: "©", gt: ">", hellip: "…", laquo: "«",
    ldquo: "“", lsquo: "‘", lt: "<", mdash: "—", nbsp: "\u00a0", ndash: "–",
    quot: "\"", raquo: "»", rdquo: "”", reg: "®", rsquo: "’", trade: "™",
    euro: "€", middot: "·"
  };
  const MIME_BY_EXTENSION = {
    jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp",
    bmp: "image/bmp", avif: "image/avif", mp4: "video/mp4", m4v: "video/mp4", webm: "video/webm",
    mov: "video/quicktime", mp3: "audio/mpeg", m4a: "audio/mp4", ogg: "audio/ogg", oga: "audio/ogg",
    opus: "audio/ogg", wav: "audio/wav", flac: "audio/flac", pdf: "application/pdf", txt: "text/plain"
  };
  const CASE_INSENSITIVE_PATHS = typeof process !== "undefined" && process.versions?.node
    ? process.platform !== "linux"
    : /Win|Mac/i.test(typeof navigator !== "undefined" ? navigator.platform : "");

  function pathKey(value) {
    const normalized = String(value || "").replace(/\\/g, "/");
    return CASE_INSENSITIVE_PATHS ? normalized.toLocaleLowerCase("en-US") : normalized;
  }

  function decodeEntities(value) {
    return String(value || "").replace(/&(#(?:x[\da-f]{1,8}|\d{1,8})|[a-z][a-z\d]{1,31});?/gi, (whole, entity) => {
      if (entity[0] === "#") {
        const hex = entity[1]?.toLowerCase() === "x";
        const number = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
        if (!Number.isFinite(number) || number <= 0 || number > 0x10ffff || (number >= 0xd800 && number <= 0xdfff)) return "\uFFFD";
        try {
          return String.fromCodePoint(number);
        } catch {
          return "\uFFFD";
        }
      }
      const name = entity;
      return NAMED_ENTITIES[name.toLowerCase()] ?? htmlNamedEntities[name] ?? htmlNamedEntities[name.toLowerCase()] ?? whole;
    });
  }

  function parseAttributes(source) {
    const attributes = Object.create(null);
    let index = 0;
    while (index < source.length) {
      while (/\s/.test(source[index] || "")) index += 1;
      if (source[index] === "/" || index >= source.length) break;
      const start = index;
      while (index < source.length && !/[\s=/>]/.test(source[index])) index += 1;
      if (start === index) {
        index += 1;
        continue;
      }
      const name = source.slice(start, index).toLowerCase();
      while (/\s/.test(source[index] || "")) index += 1;
      let value = "";
      if (source[index] === "=") {
        index += 1;
        while (/\s/.test(source[index] || "")) index += 1;
        const quote = source[index] === "\"" || source[index] === "'" ? source[index++] : "";
        const valueStart = index;
        if (quote) {
          while (index < source.length && source[index] !== quote) index += 1;
          value = source.slice(valueStart, index);
          if (source[index] === quote) index += 1;
        } else {
          while (index < source.length && !/[\s>]/.test(source[index])) index += 1;
          value = source.slice(valueStart, index);
        }
      }
      if (!name.startsWith("on") && !(name in attributes)) attributes[name] = decodeEntities(value);
    }
    return attributes;
  }

  function parseHtml(html) {
    const root = { type: "element", tag: "#document", attrs: Object.create(null), children: [], parent: null };
    const stack = [root];
    let index = 0;
    const input = String(html || "");

    while (index < input.length) {
      const current = stack[stack.length - 1];
      const open = input.indexOf("<", index);
      if (open < 0) {
        if (input.length > index) current.children.push({ type: "text", text: decodeEntities(input.slice(index)), parent: current });
        break;
      }
      if (open > index) current.children.push({ type: "text", text: decodeEntities(input.slice(index, open)), parent: current });
      index = open;

      if (input.startsWith("<!--", index)) {
        const commentEnd = input.indexOf("-->", index + 4);
        index = commentEnd < 0 ? input.length : commentEnd + 3;
        continue;
      }
      if (/^<!doctype\b/i.test(input.slice(index, index + 12)) || input.startsWith("<!", index) || input.startsWith("<?", index)) {
        const declarationEnd = input.indexOf(">", index + 2);
        index = declarationEnd < 0 ? input.length : declarationEnd + 1;
        continue;
      }

      const closing = input[index + 1] === "/";
      const nameStart = index + (closing ? 2 : 1);
      const nameMatch = input.slice(nameStart).match(/^([a-z][a-z\d:-]*)/i);
      if (!nameMatch) {
        current.children.push({ type: "text", text: "<", parent: current });
        index += 1;
        continue;
      }
      const tag = nameMatch[1].toLowerCase();
      let cursor = nameStart + nameMatch[0].length;
      let quote = "";
      while (cursor < input.length) {
        const character = input[cursor];
        if (quote) {
          if (character === quote) quote = "";
        } else if (character === "\"" || character === "'") {
          quote = character;
        } else if (character === ">") {
          break;
        }
        cursor += 1;
      }

      if (cursor >= input.length) {
        index = input.length;
        break;
      }
      const tagEnd = cursor + 1;
      if (closing) {
        for (let stackIndex = stack.length - 1; stackIndex > 0; stackIndex -= 1) {
          if (stack[stackIndex].tag === tag) {
            stack.length = stackIndex;
            break;
          }
        }
        index = tagEnd;
        continue;
      }

      if (SKIP_TAGS.has(tag)) {
        if (VOID_TAGS.has(tag)) {
          index = tagEnd;
          continue;
        }
        const closePattern = new RegExp(`</${tag}\\s*>`, "ig");
        closePattern.lastIndex = tagEnd;
        const closeMatch = closePattern.exec(input);
        index = closeMatch ? closePattern.lastIndex : input.length;
        continue;
      }

      const node = {
        type: "element",
        tag,
        attrs: parseAttributes(input.slice(nameStart + nameMatch[0].length, cursor)),
        children: [],
        parent: current
      };
      current.children.push(node);
      const selfClosing = /\/\s*>$/.test(input.slice(index, tagEnd));
      if (!VOID_TAGS.has(tag) && !selfClosing) stack.push(node);
      index = tagEnd;
    }

    return root;
  }

  function hasClass(node, name) {
    return Boolean(node && node.type === "element" && String(node.attrs.class || "").split(/\s+/).includes(name));
  }

  function classString(node) {
    return node?.attrs?.class || "";
  }

  function findAll(node, predicate, result = []) {
    if (!node || !node.children) return result;
    for (const child of node.children) {
      if (child.type === "element" && predicate(child)) result.push(child);
      if (child.children) findAll(child, predicate, result);
    }
    return result;
  }

  function findOne(node, predicate) {
    if (!node || !node.children) return null;
    for (const child of node.children) {
      if (child.type === "element" && predicate(child)) return child;
      const nested = child.children ? findOne(child, predicate) : null;
      if (nested) return nested;
    }
    return null;
  }

  function hasAncestorClass(node, classes) {
    let parent = node?.parent;
    while (parent) {
      for (const name of classes) if (hasClass(parent, name)) return true;
      parent = parent.parent;
    }
    return false;
  }

  function rawText(node, isRoot = true) {
    if (!node) return "";
    if (node.type === "text") return node.text;
    if (node.tag === "br") return "\n";
    const content = (node.children || []).map((child) => rawText(child, false)).join("");
    return !isRoot && BLOCK_TAGS.has(node.tag) ? `${content}\n` : content;
  }

  function normalizeMessageText(value) {
    return String(value || "")
      .replace(/\u00a0/g, " ")
      .replace(/[\t\f\v ]+/g, " ")
      .replace(/ *\r?\n */g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function safeLink(value) {
    const raw = String(value || "").trim();
    if (!/^https?:\/\//i.test(raw)) return "";
    try {
      const parsed = new URL(raw);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : "";
    } catch {
      return "";
    }
  }

  function makeRichNodes(node, root = true) {
    const result = [];
    for (const child of node?.children || []) {
      if (child.type === "text") {
        if (child.text) result.push({ type: "text", value: child.text });
        continue;
      }
      if (child.tag === "br") {
        result.push({ type: "br" });
        continue;
      }
      if (child.tag === "a") {
        const href = safeLink(child.attrs.href);
        result.push({ type: "link", href, children: makeRichNodes(child, false) });
        continue;
      }
      if (child.tag === "span" && /\bspoiler\b/i.test(child.attrs.class || "")) {
        result.push({ type: "spoiler", children: makeRichNodes(child, false) });
        continue;
      }
      if (child.tag === "div" || child.tag === "p") {
        if (result.length) result.push({ type: "br" });
        result.push(...makeRichNodes(child, false));
        continue;
      }
      const children = makeRichNodes(child, false);
      if (["b", "strong", "i", "em", "u", "s", "del", "ins", "code", "pre", "blockquote"].includes(child.tag)) {
        result.push({ type: child.tag, children });
      } else {
        result.push(...children);
      }
    }
    return result;
  }

  function normalizeRelativePath(htmlPath, href) {
    const raw = String(href || "").trim();
    if (!raw || raw.startsWith("#") || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(raw)) return "";
    let pathOnly = raw.split(/[?#]/, 1)[0].replace(/^\/+/, "").replace(/\\/g, "/");
    try {
      pathOnly = decodeURIComponent(pathOnly);
    } catch {
      // Keep filenames containing literal percent symbols.
    }
    const base = htmlPath.replace(/\\/g, "/").split("/").slice(0, -1);
    const parts = [...base];
    for (const segment of pathOnly.split("/")) {
      if (!segment || segment === ".") continue;
      if (segment === "..") {
        if (!parts.length) return "";
        parts.pop();
      } else {
        parts.push(segment);
      }
    }
    return parts.join("/");
  }

  function basename(value) {
    return String(value || "").replace(/\\/g, "/").split("/").pop() || "";
  }

  function findFileMetadata(relativePath, fileByPath, filesByName) {
    if (!relativePath) return null;
    const exact = fileByPath.get(pathKey(relativePath));
    if (exact) return exact;
    const sameName = filesByName.get(pathKey(basename(relativePath))) || [];
    return sameName.length === 1 ? sameName[0] : null;
  }

  function extensionOf(value) {
    const name = basename(value);
    const dot = name.lastIndexOf(".");
    return dot < 0 ? "" : name.slice(dot + 1).toLowerCase();
  }

  function attachmentKind(filePath, hint, classHints) {
    const extension = extensionOf(filePath);
    const signal = `${hint || ""} ${classHints || ""}`.toLowerCase();
    if (/sticker/.test(signal) || extension === "tgs") return "sticker";
    if (extension === "gif" || /animation|animated/.test(signal)) return "gif";
    if (/voice|audio|music/.test(signal) || /^(?:mp3|m4a|ogg|oga|opus|wav|flac|aac|wma)$/.test(extension)) return "audio";
    if (/video|animation/.test(signal) || /^(?:mp4|m4v|webm|mov|avi|mkv)$/.test(extension)) return "video";
    if (/image|photo|picture/.test(signal) || /^(?:jpe?g|png|gif|webp|bmp|avif|tiff?)$/.test(extension)) return "photo";
    return "file";
  }

  function mediaLabel(node, fallback) {
    const labelNode = findOne(node, (child) => hasClass(child, "title") || hasClass(child, "filename"));
    const text = normalizeMessageText(rawText(labelNode));
    if (text) return text;
    const image = node?.tag === "img" ? node : findOne(node, (child) => child.tag === "img");
    const alt = normalizeMessageText(image?.attrs.alt);
    if (alt && !/^(?:video|photo|image)$/i.test(alt)) return alt;
    return basename(fallback) || "Вложение";
  }

  function parseDate(value) {
    const input = normalizeMessageText(value);
    if (!input) return null;
    const match = input.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})[,\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?/);
    if (match) {
      const [, day, month, year, hour, minute, second = "0"] = match;
      const offsetMatch = input.match(/UTC\s*([+-])\s*(\d{1,2}):?(\d{2})/i);
      const offsetMinutes = offsetMatch
        ? (Number(offsetMatch[2]) * 60 + Number(offsetMatch[3])) * (offsetMatch[1] === "+" ? 1 : -1)
        : 0;
      const result = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
      return Number.isFinite(result) ? result - offsetMinutes * 60_000 : null;
    }
    const normalized = input.replace(/\s+UTC([+-]\d{2}:\d{2})$/i, "$1");
    const timestamp = Date.parse(normalized);
    return Number.isNaN(timestamp) ? null : timestamp;
  }

  function parseMessageMedia(messageNode, pagePath, fileByPath, filesByName) {
    const result = [];
    const seen = new Map();
    const wrapperClasses = ["media_wrap", "photo_wrap", "media", "document_wrap"];

    function add(rawPath, sourceNode, hint = "") {
      const relativePath = normalizeRelativePath(pagePath, rawPath);
      if (!relativePath) return;
      const key = pathKey(relativePath);
      const metadata = findFileMetadata(relativePath, fileByPath, filesByName);
      const actualPath = metadata?.path || relativePath;
      const imageNode = findOne(sourceNode, (node) => node.tag === "img");
      const hints = `${classString(sourceNode)} ${classString(imageNode)}`;
      const kind = attachmentKind(relativePath, hint, hints);
      const label = mediaLabel(sourceNode, relativePath);
      const statusNode = findOne(sourceNode, (node) => hasClass(node, "status"));
      const status = normalizeMessageText(rawText(statusNode));
      const duration = status.match(/(?:\d{1,2}:)?\d{1,2}:\d{2}(?:\.\d+)?/)?.[0] || "";
      const signal = `${hints} ${label}`;
      const round = kind === "video" && /round|video[_\s-]?message/i.test(signal);
      const voice = kind === "audio" && /voice|audio[_\s-]?message|голосов/i.test(signal);
      let thumb = "";
      if (imageNode) {
        const rawThumb = imageNode.attrs["data-src"] || imageNode.attrs.src || "";
        if (rawThumb && !/^(?:https?:|data:|blob:|\/\/)/i.test(rawThumb)) {
          const thumbPath = normalizeRelativePath(pagePath, rawThumb);
          const thumbMetadata = thumbPath ? findFileMetadata(thumbPath, fileByPath, filesByName) : null;
          if (thumbPath && pathKey(thumbPath) !== key && thumbMetadata) {
            thumb = thumbMetadata.path;
          }
        }
      }
      const previous = seen.get(key);
      if (previous) {
        if (previous.kind === "file" && kind !== "file") previous.kind = kind;
        if (!previous.duration && duration) previous.duration = duration;
        if (!previous.thumb && thumb) previous.thumb = thumb;
        previous.round ||= round;
        previous.voice ||= voice;
        if (!previous.exists && metadata) {
          previous.exists = true;
          previous.size = metadata.size || 0;
          previous.mimeType = metadata.type || "";
        }
        return;
      }
      const item = {
        path: actualPath,
        kind,
        label,
        duration,
        round,
        voice,
        thumb,
        exists: Boolean(metadata),
        size: metadata?.size || 0,
        mimeType: metadata?.type || ""
      };
      seen.set(key, item);
      result.push(item);
    }

    const mediaAnchors = findAll(messageNode, (node) =>
      node.tag === "a" && node.attrs.href
        && (wrapperClasses.some((name) => hasClass(node, name)) || hasAncestorClass(node, wrapperClasses)));
    for (const anchor of mediaAnchors) {
      const image = findOne(anchor, (node) => node.tag === "img");
      const source = findOne(anchor, (node) => node.tag === "video" || node.tag === "audio" || node.tag === "source");
      const hint = image ? "image" : source?.tag || classString(anchor);
      add(anchor.attrs.href, anchor, hint);
    }

    const localImages = findAll(messageNode, (node) =>
      node.tag === "img" && hasAncestorClass(node, wrapperClasses));
    for (const image of localImages) {
      let parent = image.parent;
      while (parent && parent.tag !== "a") parent = parent.parent;
      if (parent?.attrs?.href && normalizeRelativePath(pagePath, parent.attrs.href)) continue;
      const source = image.attrs["data-src"] || image.attrs.src;
      if (source && !/^(?:https?:|data:|blob:|\/\/)/i.test(source)) add(source, image, "image");
    }

    const embedded = findAll(messageNode, (node) =>
      (node.tag === "video" || node.tag === "audio" || node.tag === "source") && (node.attrs.src || node.attrs["data-src"]));
    for (const node of embedded) {
      const source = node.attrs["data-src"] || node.attrs.src;
      if (!/^(?:https?:|data:|blob:|\/\/)/i.test(source)) add(source, node, node.tag);
    }

    return result;
  }

  function extractAvatarPath(messageNode, pagePath, fileByPath, filesByName) {
    const avatar = findOne(messageNode, (node) => hasClass(node, "userpic"));
    const style = avatar?.attrs?.style || "";
    const match = style.match(/background(?:-image)?\s*:\s*url\(\s*(['"]?)(.*?)\1\s*\)/i);
    if (!match) return "";
    const relativePath = normalizeRelativePath(pagePath, match[2]);
    return findFileMetadata(relativePath, fileByPath, filesByName)?.path || "";
  }

  function parseMessageLinks(messageNode) {
    const result = [];
    const seen = new Set();
    const anchors = findAll(messageNode, (node) => node.tag === "a" && node.attrs.href);
    for (const anchor of anchors) {
      if (hasAncestorClass(anchor, ["media_wrap", "photo_wrap", "media", "document_wrap"])
        || ["media_wrap", "photo_wrap", "media", "document_wrap"].some((name) => hasClass(anchor, name))) continue;
      const url = safeLink(anchor.attrs.href);
      if (!url || seen.has(url)) continue;
      seen.add(url);
      result.push({
        url,
        text: normalizeMessageText(rawText(anchor)) || url
      });
    }
    return result;
  }

  function parseReactions(messageNode) {
    const nodes = findAll(messageNode, (node) => hasClass(node, "reaction"));
    const result = [];
    const seen = new Set();
    for (const node of nodes) {
      if (node.parent && hasClass(node.parent, "reaction")) continue;
      const emojiNode = findOne(node, (child) => hasClass(child, "emoji"));
      const emojiImage = findOne(node, (child) => child.tag === "img" && child.attrs.alt);
      let emoji = normalizeMessageText(rawText(emojiNode))
        || normalizeMessageText(emojiImage?.attrs.alt)
        || normalizeMessageText(rawText(node)).replace(/\d+\s*$/, "").trim();
      const countNode = findOne(node, (child) => hasClass(child, "count"));
      const fullText = normalizeMessageText(rawText(node));
      const count = normalizeMessageText(rawText(countNode)) || fullText.match(/(\d+)\s*$/)?.[1] || "";
      if (!emoji) continue;
      const key = `${emoji}:${count}:${hasClass(node, "active") ? 1 : 0}`;
      if (seen.has(key)) continue;
      seen.add(key);
      result.push({
        emoji,
        count,
        active: hasClass(node, "active"),
        paid: hasClass(node, "paid")
      });
    }
    return result;
  }

  function chatNameFromDocument(root, directory) {
    const candidates = [
      findOne(root, (node) => hasClass(node, "text") && hasAncestorClass(node, ["page_header"])),
      findOne(root, (node) => hasClass(node, "chat_name")),
      findOne(root, (node) => node.tag === "title")
    ];
    for (const candidate of candidates) {
      const text = normalizeMessageText(rawText(candidate));
      if (text && !/^telegram(?: desktop)?$/i.test(text) && !/^messages(?:\s+\d+)?$/i.test(text)) return text;
    }
    const fallback = basename(directory);
    if (fallback && !/^chats?$/i.test(fallback)) {
      return /^chat[_\s-]?\d+$/i.test(fallback) ? `Чат ${fallback.replace(/^chat[_\s-]?/i, "")}` : fallback;
    }
    return "Личная переписка";
  }

  function messageNumber(id) {
    const match = String(id || "").match(/(\d+)(?!.*\d)/);
    return match ? Number(match[1]) : null;
  }

  function parsePage(html, pagePath, context) {
    const documentRoot = parseHtml(html);
    const directory = pagePath.includes("/") ? pagePath.slice(0, pagePath.lastIndexOf("/")) : "";
    const groupKey = pathKey(directory) || "telegram-archive-root";
    if (!context.groups.has(groupKey)) {
      context.groups.set(groupKey, {
        key: groupKey,
        name: chatNameFromDocument(documentRoot, directory),
        directory,
        avatarPath: "",
        messages: []
      });
    } else {
      const group = context.groups.get(groupKey);
      const extractedName = chatNameFromDocument(documentRoot, directory);
      if (extractedName && group.name === basename(directory)) group.name = extractedName;
    }

    const messageNodes = findAll(documentRoot, (node) => hasClass(node, "message"));
    const group = context.groups.get(groupKey);
    for (let index = 0; index < messageNodes.length; index += 1) {
      const element = messageNodes[index];
      const service = hasClass(element, "service");
      const forwardedNode = findOne(element, (node) => hasClass(node, "forwarded") || hasClass(node, "forwarded_from"));
      const senderNode = findOne(element, (node) =>
        hasClass(node, "from_name") && !hasAncestorClass(node, ["forwarded", "forwarded_from"]));
      const sender = normalizeMessageText(rawText(senderNode));
      const dateNode = findOne(element, (node) => hasClass(node, "date"));
      const date = parseDate(dateNode?.attrs.title || rawText(dateNode));
      const textNode = findOne(element, (node) =>
        (hasClass(node, "text") || hasClass(node, "message_text"))
        && !hasAncestorClass(node, ["forwarded", "forwarded_from"]));
      const serviceNode = service
        ? (findOne(element, (node) => hasClass(node, "body") && hasClass(node, "details"))
          || findOne(element, (node) => hasClass(node, "details") && !hasClass(node, "date"))
          || findOne(element, (node) => hasClass(node, "body")))
        : null;
      const actualTextNode = service ? serviceNode : textNode;
      const text = normalizeMessageText(rawText(actualTextNode));
      const media = parseMessageMedia(element, pagePath, context.fileByPath, context.filesByName);
      const links = parseMessageLinks(element);
      const reactions = parseReactions(element);
      const replyNode = findOne(element, (node) => hasClass(node, "reply_to"));
      const replyLink = findOne(replyNode, (node) => node.tag === "a" && node.attrs.href);
      const replyMatch = String(replyLink?.attrs.href || "").match(/(?:message|go_to_message)[_-]?(\d+)/i);
      const id = element.attrs.id || "";
      const avatarPath = extractAvatarPath(element, pagePath, context.fileByPath, context.filesByName);
      const message = {
        id,
        sender,
        service,
        outgoing: /\boutgoing\b|\bis_out\b/.test(classString(element)) || /^(?:you|вы)$/i.test(sender),
        joined: hasClass(element, "joined"),
        avatarPath,
        text,
        richNodes: !service && actualTextNode ? makeRichNodes(actualTextNode) : [],
        media,
        links,
        reactions,
        reply: normalizeMessageText(rawText(replyNode)),
        replyToId: replyMatch ? `message${replyMatch[1]}` : "",
        forwarded: normalizeMessageText(rawText(forwardedNode)),
        date,
        timeLabel: normalizeMessageText(rawText(dateNode)),
        pagePath,
        pageOrder: index,
        number: messageNumber(id)
      };
      message.searchText = normalizeMessageText([
        message.sender,
        message.text,
        message.reply,
        message.forwarded,
        ...message.media.map((item) => item.label),
        ...message.links.flatMap((item) => [item.text, item.url]),
        ...message.reactions.map((item) => item.emoji)
      ].filter(Boolean).join(" "));
      if (message.text || message.media.length || message.links.length || message.reactions.length || message.reply || message.forwarded || message.service) {
        group.messages.push(message);
      }
      if (!group.avatarPath && avatarPath) group.avatarPath = avatarPath;
    }
  }

  function isAlbumVisual(item) {
    return Boolean(item) && ["photo", "image", "video", "gif"].includes(item.kind);
  }

  function appendAlbumText(previous, message) {
    if (!message.text) return;
    const previousNodes = previous.richNodes?.length
      ? previous.richNodes
      : (previous.text ? [{ type: "text", value: previous.text }] : []);
    const messageNodes = message.richNodes?.length
      ? message.richNodes
      : (message.text ? [{ type: "text", value: message.text }] : []);
    previous.richNodes = previousNodes.length
      ? [...previousNodes, { type: "text", value: "\n" }, ...messageNodes]
      : messageNodes;
    previous.text = previous.text ? `${previous.text}\n${message.text}` : message.text;
  }

  function mergeAlbumMessages(messages) {
    const result = [];
    for (const message of messages) {
      const previous = result[result.length - 1];
      const canMerge = previous
        && message.joined
        && !message.service
        && message.media.length > 0
        && previous.media.length > 0
        && message.date !== null
        && previous.date === message.date
        && previous.media.every(isAlbumVisual)
        && message.media.every(isAlbumVisual);
      if (!canMerge) {
        result.push(message);
        continue;
      }
      previous.media.push(...message.media);
      previous.album = true;
      if (!previous.albumIds) previous.albumIds = [previous.id].filter(Boolean);
      if (message.id) previous.albumIds.push(message.id);
      appendAlbumText(previous, message);
      if (message.reply && !previous.reply) previous.reply = message.reply;
      if (message.forwarded && !previous.forwarded) previous.forwarded = message.forwarded;
      if (message.links.length) previous.links.push(...message.links);
      if (message.reactions.length) {
        const existing = new Set(previous.reactions.map((reaction) => reaction.emoji));
        for (const reaction of message.reactions) {
          if (!existing.has(reaction.emoji)) previous.reactions.push(reaction);
        }
      }
      previous.searchText = normalizeMessageText([
        previous.sender,
        previous.text,
        previous.reply,
        previous.forwarded,
        ...previous.media.map((item) => item.label),
        ...previous.links.flatMap((item) => [item.text, item.url])
      ].filter(Boolean).join(" "));
    }
    return result;
  }

  function normalizeSortAndDedupe(messages) {
    messages.sort((a, b) => {
      if (a.number !== null && b.number !== null && a.number !== b.number) return a.number - b.number;
      if (a.date !== null && b.date !== null && a.date !== b.date) return a.date - b.date;
      if (a.pagePath === b.pagePath) return a.pageOrder - b.pageOrder;
      return a.pagePath.localeCompare(b.pagePath, "ru", { numeric: true, sensitivity: "base" });
    });

    const seen = new Set();
    const unique = [];
    let lastSender = "";
    for (const message of messages) {
      const rootPage = message.pagePath.replace(/messages\d*\.html?$/i, "");
      const key = message.id
        ? `${pathKey(rootPage)}|${message.id}`
        : `${message.pagePath}|${message.date || ""}|${message.sender}|${message.text}`;
      if (seen.has(key)) continue;
      seen.add(key);
      if (!message.sender && message.joined && !message.service) message.sender = lastSender;
      if (message.sender) lastSender = message.sender;
      message.searchText = normalizeMessageText([
        message.sender,
        message.text,
        message.reply,
        message.forwarded,
        ...message.media.map((item) => item.label),
        ...message.links.flatMap((item) => [item.text, item.url])
      ].filter(Boolean).join(" "));
      unique.push(message);
    }
    return mergeAlbumMessages(unique);
  }

  function createContext(archiveName, fileMetadata) {
    const fileByPath = new Map();
    const filesByName = new Map();
    for (const entry of fileMetadata || []) {
      const item = {
        path: String(entry.path || "").replace(/\\/g, "/"),
        size: Number(entry.size) || 0,
        type: entry.type || MIME_BY_EXTENSION[extensionOf(entry.path)] || ""
      };
      fileByPath.set(pathKey(item.path), item);
      const name = pathKey(basename(item.path));
      if (!filesByName.has(name)) filesByName.set(name, []);
      filesByName.get(name).push(item);
    }
    return { archiveName, groups: new Map(), fileByPath, filesByName, skippedFiles: 0 };
  }

  function finishContext(context) {
    const chats = [];
    for (const group of context.groups.values()) {
      const messages = normalizeSortAndDedupe(group.messages);
      if (!messages.length) continue;
      const latestDate = messages.reduce((latest, message) => {
        if (message.date === null) return latest;
        return latest === null || message.date > latest ? message.date : latest;
      }, null);
      chats.push({
        key: group.key,
        name: normalizeMessageText(group.name) || "Личная переписка",
        directory: group.directory,
        avatarPath: group.avatarPath || "",
        messages,
        latestDate
      });
    }

    chats.sort((a, b) => {
      const aTime = a.latestDate || 0;
      const bTime = b.latestDate || 0;
      return bTime - aTime || a.name.localeCompare(b.name, "ru", { sensitivity: "base" });
    });
    return {
      chats,
      fileCount: context.fileByPath.size,
      messageCount: chats.reduce((count, chat) => count + chat.messages.length, 0),
      skippedFiles: context.skippedFiles
    };
  }

  function reportProgress(send, complete, total, fileName) {
    send({
      type: "progress",
      complete,
      total,
      fileName: basename(fileName)
    });
  }

  async function runNodeWorker(workerData) {
    const fs = require("node:fs/promises");
    const path = require("node:path");
    const { parentPort } = require("node:worker_threads");
    const send = (message) => parentPort.postMessage(message);
    try {
      const context = createContext(workerData.archiveName, workerData.fileMetadata);
      const htmlPaths = workerData.htmlPaths || [];
      const rootReal = await fs.realpath(workerData.rootDir);
      for (let index = 0; index < htmlPaths.length; index += 1) {
        const relative = String(htmlPaths[index]).replace(/\\/g, "/");
        const absolute = path.resolve(rootReal, ...relative.split("/"));
        try {
          const realFile = await fs.realpath(absolute);
          const relativeCheck = path.relative(rootReal, realFile);
          if (!relativeCheck.startsWith("..") && !path.isAbsolute(relativeCheck) && (await fs.stat(realFile)).isFile()) {
            const html = (await fs.readFile(realFile)).toString("utf8").replace(/^\uFEFF/, "");
            parsePage(html, relative, context);
          } else {
            context.skippedFiles += 1;
          }
        } catch {
          // A broken page is skipped; any other pages in the export remain readable.
          context.skippedFiles += 1;
        }
        reportProgress(send, index + 1, htmlPaths.length, relative);
      }
      const payload = finishContext(context);
      if (!payload.chats.length) {
        throw new Error("HTML-файлы найдены, но сообщений в них не обнаружено. Проверьте, что это экспорт Telegram Desktop в формате HTML.");
      }
      send({ type: "result", payload });
    } catch (error) {
      send({ type: "error", message: error?.message || "Не удалось разобрать HTML-экспорт." });
    }
  }

  function attachBrowserWorker() {
    let context = null;
    self.onmessage = (event) => {
      const message = event.data || {};
      if (message.type === "start") {
        context = createContext(message.archiveName || "Архив Telegram", message.fileMetadata || []);
        self.postMessage({ type: "ready" });
        return;
      }
      if (message.type === "page" && context) {
        try {
          parsePage(String(message.html || ""), String(message.path || "messages.html"), context);
          self.postMessage({ type: "page-ready", path: message.path });
        } catch (error) {
          context.skippedFiles += 1;
          self.postMessage({ type: "page-error", path: message.path, message: error?.message || "Ошибка страницы" });
        }
        return;
      }
      if (message.type === "skip" && context) {
        context.skippedFiles += 1;
        self.postMessage({ type: "page-ready", path: message.path });
        return;
      }
      if (message.type === "finish" && context) {
        try {
          const payload = finishContext(context);
          if (!payload.chats.length) {
            self.postMessage({
              type: "error",
              message: "HTML-файлы найдены, но сообщений в них не обнаружено. Проверьте, что это экспорт Telegram Desktop в формате HTML."
            });
          } else {
            self.postMessage({ type: "result", payload });
          }
        } catch (error) {
          self.postMessage({ type: "error", message: error?.message || "Не удалось разобрать HTML-экспорт." });
        }
        context = null;
      }
    };
  }

  if (typeof require === "function" && typeof process !== "undefined" && process.versions?.node) {
    const { workerData } = require("node:worker_threads");
    if (workerData?.mode === "node") runNodeWorker(workerData);
  } else if (typeof self !== "undefined") {
    attachBrowserWorker();
  }
})();
