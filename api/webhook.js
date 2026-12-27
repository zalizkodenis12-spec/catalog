import crypto from "crypto";

// SHA-256 хеш секретного заголовка Telegram Webhook.
// Сам токен бота ніде в коді або на GitHub НЕ зберігається (100% захист від витоку).
const EXPECTED_SECRET_HASH = "857e01ca3d02494a2ac50c9c7b4e52f5f0ad9afd0cc936fa42cb1a5438099ad8";

// Кеш мови користувача в пам'яті інстансу (фолбек, якщо TELEGRAM_BOT_TOKEN не заданий на Vercel)
const userLangCache = new Map();

const TEXTS = {
  chooseInitial:
    "🌐 <b>Оберіть мову / Choose your language</b>\n\n" +
    "Надалі ви завжди зможете змінити мову командою /language",
  changeLang: {
    uk: "🌐 На яку мову ви хочете змінити програму?",
    en: "🌐 Which language would you like to switch the app to?"
  },
  welcome: {
    uk:
      "Привіт, це <b>DWS Cards</b> — каталог NFC-карток, який закриває три задачі бізнесу:\n\n" +
      "• зібрати більше 5★ відгуків у Google\n" +
      "• залучити підписників в Instagram і TikTok\n" +
      "• поділитися сайтом, соцмережами чи Wi-Fi в один дотик\n\n" +
      "Тут зібрані всі позиції наших NFC-карток — квадратні, круглі, прямокутні та під власний дизайн — з цінами під будь-який тираж, фотогалереєю та характеристиками.",
    en:
      "Hi! This is <b>DWS Cards</b> — an NFC cards catalog that solves three key business goals:\n\n" +
      "• collect more 5★ Google reviews\n" +
      "• grow your Instagram and TikTok followers\n" +
      "• share your website, social media, or Wi-Fi in one tap\n\n" +
      "Here you'll find all our NFC cards — square, round, rectangular, and custom designs — with volume pricing in USD, photo galleries, and full specifications."
  },
  openBtn: {
    uk: "Відкрити каталог",
    en: "Open Catalog"
  },
  menuBtn: {
    uk: "Каталог",
    en: "Catalog"
  }
};

const LANG_KEYBOARD = {
  inline_keyboard: [
    [
      { text: "🇺🇦 Ua", callback_data: "lang_uk" },
      { text: "🇬🇧 En", callback_data: "lang_en" }
    ]
  ]
};

function verifyTelegramSecret(headerValue) {
  if (!headerValue || typeof headerValue !== "string") return false;
  const actualHash = crypto.createHash("sha256").update(headerValue).digest("hex");
  try {
    return crypto.timingSafeEqual(
      Buffer.from(actualHash, "hex"),
      Buffer.from(EXPECTED_SECRET_HASH, "hex")
    );
  } catch {
    return false;
  }
}

async function tgApi(botToken, method, payload) {
  if (!botToken) return null;
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch {
    return null;
  }
}

async function getSavedUserLang(botToken, chatId) {
  if (botToken) {
    const res = await tgApi(botToken, "getChatMenuButton", { chat_id: chatId });
    const url = res?.result?.web_app?.url || "";
    if (url.includes("lang=en")) {
      userLangCache.set(chatId, "en");
      return "en";
    }
    if (url.includes("lang=uk")) {
      userLangCache.set(chatId, "uk");
      return "uk";
    }
  }
  return userLangCache.get(chatId) || null;
}

function buildCatalogButton(webAppUrl, lang) {
  const text = TEXTS.openBtn[lang] || TEXTS.openBtn.uk;
  if (webAppUrl) {
    return { text, web_app: { url: `${webAppUrl}?lang=${lang}` } };
  }
  return { text, url: "https://t.me/katalog_nfc_bot?startapp" };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  const secretHeader = req.headers["x-telegram-bot-api-secret-token"];
  if (!verifyTelegramSecret(secretHeader)) {
    return res.status(403).json({ ok: false, error: "Forbidden" });
  }

  const botToken = String(process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const host = req.headers["x-forwarded-host"] || req.headers.host || "";
  const webAppUrl = host ? `https://${host}/` : "";
  const update = req.body || {};

  // 1. Обробка натискання кнопок вибору мови (Ua / En)
  if (update.callback_query) {
    const cb = update.callback_query;
    const data = String(cb.data || "");
    const chatId = cb.message?.chat?.id;
    const messageId = cb.message?.message_id;

    if (!chatId || (data !== "lang_uk" && data !== "lang_en")) {
      return res.status(200).json({ ok: true });
    }

    const lang = data === "lang_en" ? "en" : "uk";
    userLangCache.set(chatId, lang);

    const catalogButton = buildCatalogButton(webAppUrl, lang);

    if (botToken) {
      await tgApi(botToken, "answerCallbackQuery", { callback_query_id: cb.id });
      if (webAppUrl) {
        await tgApi(botToken, "setChatMenuButton", {
          chat_id: chatId,
          menu_button: {
            type: "web_app",
            text: TEXTS.menuBtn[lang],
            web_app: { url: `${webAppUrl}?lang=${lang}` }
          }
        });
      }
      if (messageId) {
        await tgApi(botToken, "editMessageText", {
          chat_id: chatId,
          message_id: messageId,
          text: TEXTS.welcome[lang],
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[catalogButton]] }
        });
      } else {
        await tgApi(botToken, "sendMessage", {
          chat_id: chatId,
          text: TEXTS.welcome[lang],
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[catalogButton]] }
        });
      }
      return res.status(200).json({ ok: true });
    }

    // Фолбек без TELEGRAM_BOT_TOKEN у змінних Vercel: відповідаємо напряму вебхуком
    if (messageId) {
      return res.status(200).json({
        method: "editMessageText",
        chat_id: chatId,
        message_id: messageId,
        text: TEXTS.welcome[lang],
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[catalogButton]] }
      });
    }

    return res.status(200).json({
      method: "sendMessage",
      chat_id: chatId,
      text: TEXTS.welcome[lang],
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: [[catalogButton]] }
    });
  }

  // 2. Обробка текстових команд (/start, /language)
  const message = update.message;
  if (!message || !message.chat || !message.chat.id) {
    return res.status(200).json({ ok: true });
  }

  const chatId = message.chat.id;
  const text = String(message.text || "").trim();

  if (text.startsWith("/language")) {
    const currentLang = (await getSavedUserLang(botToken, chatId)) || "uk";
    return res.status(200).json({
      method: "sendMessage",
      chat_id: chatId,
      text: TEXTS.changeLang[currentLang] || TEXTS.changeLang.uk,
      parse_mode: "HTML",
      reply_markup: LANG_KEYBOARD
    });
  }

  if (text.startsWith("/start")) {
    const savedLang = await getSavedUserLang(botToken, chatId);

    // Якщо користувач ще НЕ обирав мову — одноразове повідомлення українською з кнопками Ua / En
    if (!savedLang) {
      return res.status(200).json({
        method: "sendMessage",
        chat_id: chatId,
        text: TEXTS.chooseInitial,
        parse_mode: "HTML",
        reply_markup: LANG_KEYBOARD
      });
    }

    // Якщо мову вже обрано — одразу привітання та кнопка обраною мовою
    const catalogButton = buildCatalogButton(webAppUrl, savedLang);
    return res.status(200).json({
      method: "sendMessage",
      chat_id: chatId,
      text: TEXTS.welcome[savedLang],
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: [[catalogButton]] }
    });
  }

  return res.status(200).json({ ok: true });
}
