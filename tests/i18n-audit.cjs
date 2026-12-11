"use strict";
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { _electron: electron } = require("playwright-core");

(async () => {
  const userData = await fs.mkdtemp(path.join(os.tmpdir(), "archive-i18n-audit-"));
  const app = await electron.launch({
    args: [".", `--user-data-dir=${userData}`, `--open-folder=${path.join(process.cwd(), "tests", "fixtures", "telegram-export")}`],
    cwd: process.cwd(),
    env: { ...process.env, ELECTRON_DISABLE_SECURITY_WARNINGS: "1" }
  });
  const page = await app.firstWindow();
  await page.waitForSelector(".chat-row");
  await page.click("#menuButton");
  await page.click("#languageToggle");
  await page.waitForFunction(() => document.documentElement.lang === "en");
  const collect = async (name) => {
    const values = await page.evaluate(() => {
      const skip = ".message-text,.message-reply,.message-forwarded,.message-sender,.chat-title,.chat-row-preview,.preview-sender,.search-result-heading,.search-result-snippet,.search-sender,.media-card-title,.media-card-sender,.media-card-caption,.media-file-copy,.message-link-chip,.viewer-title,.viewer-caption,.viewer-details,.viewer-document-card,.profile-head,.profile-head-copy,.recent-menu-item,.welcome-recent,.header-chat-copy strong,.day-pill,.message-time,.message-reaction,.media-card-image,.tgs-sticker,.message-sticker-media,.media-missing-copy strong,[data-user-content]";
      const found = new Set();
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const parent = node.parentElement;
        if (!parent || parent.closest("script,style,textarea") || parent.closest(skip)) continue;
        const text = node.nodeValue.trim();
        if (text && /[А-Яа-яЁё]/.test(text)) found.add(text);
      }
      for (const el of document.querySelectorAll("[title],[placeholder],[aria-label]")) {
        if (el.closest(skip)) continue;
        for (const attr of ["title", "placeholder", "aria-label"]) {
          const value = el.getAttribute(attr);
          if (value && /[А-Яа-яЁё]/.test(value)) found.add(`@${attr}: ${value}`);
        }
      }
      return [...found].sort();
    });
    if (values.length) console.log(`--- ${name} ---\n${values.join("\n")}`);
  };
  await collect("menu");
  await page.click("#menuButton");
  await page.click("#searchToggle");
  await collect("search empty");
  await page.fill("#messageSearchInput", "test");
  await collect("search no results");
  await page.click("#closeSearch");
  await page.click("#headerProfileButton");
  await collect("profile");
  await page.locator("#chatInfoPopover .profile-action", { hasText: "All attachments" }).click();
  await page.waitForSelector("#mediaView:not([hidden])");
  await collect("media");
  await page.click("#closeMedia");
  await page.locator(".message-time").first().click();
  await page.waitForSelector("#datePickerPopover:not([hidden])");
  await collect("date picker");
  await page.keyboard.press("Escape");
  await app.close();
  await fs.rm(userData, { recursive: true, force: true });
})().catch((error) => { console.error(error); process.exit(1); });
