/**
 * DWS Cards — Hardened Telegram Bot Runner & Anti-Hijack Guard
 * Жодних захардкоджених токенів у коді: ключ береться виключно з локального .env (який заблокований у .gitignore).
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadLocalEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return {};
  const raw = fs.readFileSync(envPath, "utf8");
  const out = {};
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    out[key] = val;
  }
  return out;
}

const localEnv = loadLocalEnv();
const TOKEN = String(process.env.TELEGRAM_BOT_TOKEN || localEnv.TELEGRAM_BOT_TOKEN || "").trim();
const BOT_USERNAME = String(process.env.TELEGRAM_BOT_USERNAME || localEnv.TELEGRAM_BOT_USERNAME || "katalog_nfc_bot").trim();
const WEBHOOK_SECRET = String(process.env.WEBHOOK_SECRET_TOKEN || localEnv.WEBHOOK_SECRET_TOKEN || "").trim();
const WEBAPP_URL = String(process.env.WEBAPP_URL || localEnv.WEBAPP_URL || "").trim().replace(/\/+$/, "");

if (!TOKEN) {
  console.error("[DWS Cards Bot] Помилка: TELEGRAM_BOT_TOKEN не знайдено у файлі .env");
  process.exit(1);
}

const WELCOME_PLAIN =
  "Привіт, це DWS Cards — каталог NFC-карток, який закриває три задачі бізнесу:\n\n" +
  "• зібрати більше 5★ відгуків у Google\n" +
  "• залучити підписників в Instagram і TikTok\n" +
  "• поділитися сайтом, соцмережами чи Wi-Fi в один дотик\n\n" +
  "Тут зібрані всі 14 позицій наших NFC-карток — квадратні, круглі, прямокутні та під власний дизайн — з цінами під будь-який тираж, фотогалереєю та характеристиками.";

const WELCOME_HTML =
  "Привіт, це <b>DWS Cards</b> — каталог NFC-карток, який закриває три задачі бізнесу:\n\n" +
  "• зібрати більше 5★ відгуків у Google\n" +
  "• залучити підписників в Instagram і TikTok\n" +
  "• поділитися сайтом, соцмережами чи Wi-Fi в один дотик\n\n" +
  "Тут зібрані всі 14 позицій наших NFC-карток — квадратні, круглі, прямокутні та під власний дизайн — з цінами під будь-який тираж, фотогалереєю та характеристиками.";

const SHORT_DESCRIPTION =
  "DWS Cards — каталог NFC-карток для бізнесу: відгуки Google, Instagram, TikTok, Telegram, Wi-Fi та власний дизайн.";

async function tgRequest(method, payload = {}, timeoutMs = 35000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timer);
    return await res.json();
  } catch (err) {
    clearTimeout(timer);
    if (err.name !== "AbortError") {
      console.warn(`[DWS Cards Bot] API warning (${method}):`, err.message);
    }
    return null;
  }
}

export async function configureBotProfile() {
  // 1. Встановлюємо текст перед кнопкою «Розпочати / Start» (зберігається на серверах Telegram 24/7)
  await tgRequest("setMyDescription", { description: WELCOME_PLAIN }, 10000);

  // 2. Встановлюємо короткий опис профілю бота
  await tgRequest("setMyShortDescription", { short_description: SHORT_DESCRIPTION }, 10000);

  // 3. Встановлюємо команду /start
  await tgRequest("setMyCommands", {
    commands: [{ command: "start", description: "Відкрити каталог NFC-карток" }]
  }, 10000);

  // 4. Якщо вказано WEBAPP_URL — ставимо кнопку меню та захищений Webhook на Vercel
  if (/^https:\/\//i.test(WEBAPP_URL)) {
    await tgRequest("setChatMenuButton", {
      menu_button: {
        type: "web_app",
        text: "Каталог",
        web_app: { url: WEBAPP_URL }
      }
    }, 10000);

    if (WEBHOOK_SECRET) {
      await tgRequest("setWebhook", {
        url: `${WEBAPP_URL}/api/webhook`,
        secret_token: WEBHOOK_SECRET,
        allowed_updates: ["message"],
        drop_pending_updates: false
      }, 10000);
    }
  } else {
    // Захист: якщо сторонній вебхук був кимось встановлений — очищаємо його
    const wh = await tgRequest("getWebhookInfo", {}, 10000);
    if (wh?.result?.url) {
      await tgRequest("deleteWebhook", { drop_pending_updates: false }, 10000);
    }
  }
}

async function handleUpdate(update) {
  if (!update || !update.message || !update.message.chat) return;
  const chatId = update.message.chat.id;
  const text = String(update.message.text || "").trim();

  if (text.startsWith("/start")) {
    const button = /^https:\/\//i.test(WEBAPP_URL)
      ? { text: "Відкрити каталог", web_app: { url: WEBAPP_URL } }
      : { text: "Відкрити каталог", url: `https://t.me/${BOT_USERNAME}?startapp` };

    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: WELCOME_HTML,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [[button]]
      }
    }, 10000);
  }
}

let offset = 0;
async function pollLoop() {
  let delay = 1200;
  try {
    const res = await tgRequest("getUpdates", { offset, timeout: 25 }, 35000);
    if (res && res.ok && Array.isArray(res.result)) {
      for (const upd of res.result) {
        offset = upd.update_id + 1;
        await handleUpdate(upd);
      }
    } else if (res && res.error_code === 409) {
      // Якщо працює наш захищений Vercel Webhook — локальний поллінг не заважає
      delay = 10000;
    }
  } catch {
    delay = 5000;
  }
  setTimeout(pollLoop, delay);
}

const isSetupOnly = process.argv.includes("--setup");

configureBotProfile().then(() => {
  console.log("[DWS Cards Bot] Профіль бота, текст вітання та захист успішно налаштовано!");
  if (isSetupOnly) {
    process.exit(0);
  }
  console.log("[DWS Cards Bot] Захищений бот запущений і відповідає на /start...");
  pollLoop();
});
