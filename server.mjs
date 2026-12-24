import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load local .env file if present (without external dependencies)
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

const PORT = Number(process.env.PORT) || 10000;
const DIST_DIR = path.join(__dirname, 'dist');
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const BOT_TOKEN = (process.env.BOT_TOKEN || '').trim();
const BOT_USERNAME = (process.env.BOT_USERNAME || 'Wqut_bot').trim();
const SITE_URL = (process.env.SITE_URL || 'https://waton.onrender.com').trim().replace(/\/+$/, '');
const DEPLOY_VER = Date.now().toString(36);
const FRESH_SITE_URL = `${SITE_URL}/?v=${DEPLOY_VER}`;
const UPSTASH_URL = (process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
const UPSTASH_TOKEN = (process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
const CLOUD_DB_KEY = 'infologik_db_v1';

// Shared server database (synced across all users & devices)
let dbState = {
  users: [],
  questions: null,
  siteConfig: null,
  creatorInfo: null,
  chatMessages: [],
  chatLocked: false,
  chatClearedAt: 0
};

// userId -> lastSeen timestamp (ms)
const presenceMap = new Map();
const ONLINE_TTL_MS = 35000;

function getOnlineUserIds() {
  const now = Date.now();
  const ids = [];
  for (const [uid, ts] of presenceMap.entries()) {
    if (now - ts <= ONLINE_TTL_MS) {
      ids.push(uid);
    } else {
      presenceMap.delete(uid);
    }
  }
  return ids;
}

function applyParsedDb(parsed) {
  if (!parsed || typeof parsed !== 'object') return;
  dbState = {
    users: Array.isArray(parsed.users) ? parsed.users : [],
    questions: Array.isArray(parsed.questions) ? parsed.questions : null,
    siteConfig: parsed.siteConfig && typeof parsed.siteConfig === 'object' ? parsed.siteConfig : null,
    creatorInfo: parsed.creatorInfo && typeof parsed.creatorInfo === 'object' ? parsed.creatorInfo : null,
    chatMessages: Array.isArray(parsed.chatMessages) ? parsed.chatMessages : [],
    chatLocked: Boolean(parsed.chatLocked),
    chatClearedAt: Number(parsed.chatClearedAt) || 0
  };
}

async function loadDbFromDisk() {
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    try {
      const resp = await fetch(`${UPSTASH_URL}/get/${CLOUD_DB_KEY}`, {
        headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` }
      });
      const data = await resp.json();
      if (data && typeof data.result === 'string' && data.result) {
        applyParsedDb(JSON.parse(data.result));
        console.log('☁️ Bulutli baza (Upstash Redis) yuklandi!');
        return;
      }
    } catch (e) {
      console.warn('Upstash yuklashda xatolik:', e.message);
    }
  }

  try {
    if (fs.existsSync(DB_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
      applyParsedDb(parsed);
    }
  } catch (e) {
    console.warn('db.json o‘qishda xatolik:', e.message);
  }
}

function saveDbToDisk() {
  const serialized = JSON.stringify(dbState);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, serialized, 'utf-8');
  } catch (e) {
    console.warn('db.json saqlashda xatolik:', e.message);
  }

  if (UPSTASH_URL && UPSTASH_TOKEN) {
    fetch(`${UPSTASH_URL}/set/${CLOUD_DB_KEY}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${UPSTASH_TOKEN}`,
        'Content-Type': 'text/plain; charset=utf-8'
      },
      body: serialized
    }).catch((e) => console.warn('Upstash saqlashda xatolik:', e.message));
  }
}

// code -> { code, phone, name, telegramId, username, expiresAt }
const pendingCodes = new Map();

function cleanupExpiredCodes() {
  const now = Date.now();
  for (const [k, v] of pendingCodes.entries()) {
    if (v.expiresAt <= now) {
      pendingCodes.delete(k);
    }
  }
}

function formatPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('998') && digits.length === 12) {
    return `+${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 10)} ${digits.slice(10, 12)}`;
  }
  return digits ? `+${digits}` : '';
}

function generateUniqueCode() {
  for (let i = 0; i < 20; i++) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    if (!pendingCodes.has(code)) return code;
  }
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function tgApi(method, payload) {
  if (!BOT_TOKEN) return null;
  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload || {})
  });
  return res.json();
}

async function handleTelegramUpdate(update) {
  const msg = update?.message;
  if (!msg || !msg.chat) return;
  const chatId = msg.chat.id;

  if (msg.contact) {
    if (msg.contact.user_id && msg.from && msg.contact.user_id !== msg.from.id) {
      await tgApi('sendMessage', {
        chat_id: chatId,
        text: "❌ Iltimos, faqat o'zingizning telefon raqamingizni yuboring!"
      });
      return;
    }

    cleanupExpiredCodes();
    const phone = formatPhone(msg.contact.phone_number);
    const fullName = [msg.contact.first_name, msg.contact.last_name]
      .filter(Boolean)
      .join(' ')
      .trim() || msg.from?.first_name || 'Foydalanuvchi';
    const code = generateUniqueCode();

    pendingCodes.set(code, {
      code,
      phone,
      name: fullName,
      telegramId: msg.from?.id || chatId,
      username: msg.from?.username ? `@${msg.from.username}` : null,
      expiresAt: Date.now() + 10 * 60 * 1000
    });

    await tgApi('sendMessage', {
      chat_id: chatId,
      text:
        `✅ Raqamingiz tasdiqlandi: ${phone}\n\n` +
        `🔐 InfoLogik saytiga kirish kodingiz:\n` +
        `👉 <code>${code}</code>\n\n` +
        `Ushbu 6 xonali kodni saytga qaytib kiriting (10 daqiqa amal qiladi).\n` +
        `🌐 Sayt: ${SITE_URL}`,
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [{ text: '🌐 InfoLogik saytiga o‘tish', url: FRESH_SITE_URL }]
        ]
      }
    });
    return;
  }

  if (msg.text && msg.text.trim() === '/site') {
    await tgApi('sendMessage', {
      chat_id: chatId,
      text: `🌐 InfoLogik platformasini ochish uchun quyidagi tugmani bosing:`,
      reply_markup: {
        inline_keyboard: [
          [{ text: '🚀 Saytni ochish (Mini App)', web_app: { url: FRESH_SITE_URL } }],
          [{ text: '🌐 Brauzerda ochish', url: FRESH_SITE_URL }]
        ]
      }
    });
    return;
  }

  // /start or any other message -> ask for phone contact
  await tgApi('sendMessage', {
    chat_id: chatId,
    text:
      `👋 Assalomu alaykum, ${msg.from?.first_name || "do'st"}!\n\n` +
      `🌐 Sayt manzili: ${SITE_URL}\n\n` +
      `InfoLogik saytiga kirish uchun quyidagi tugma orqali telefon raqamingizni yuboring — sizga bir martalik kirish kodi beriladi:`,
    reply_markup: {
      keyboard: [
        [{ text: '📱 Telefon raqamni yuborish', request_contact: true }]
      ],
      resize_keyboard: true,
      one_time_keyboard: true
    }
  });
}

async function setupBotMenu() {
  try {
    await tgApi('setChatMenuButton', {
      menu_button: {
        type: 'web_app',
        text: '🚀 InfoLogik Sayt',
        web_app: { url: FRESH_SITE_URL }
      }
    });
    await tgApi('setMyCommands', {
      commands: [
        { command: 'start', description: 'Kirish kodini olish' },
        { command: 'site', description: 'InfoLogik saytini ochish' }
      ]
    });
  } catch (e) {
    console.warn('Bot menyusini sozlashda xatolik:', e?.message || e);
  }
}

let pollingOffset = 0;
async function pollTelegram() {
  if (!BOT_TOKEN) {
    console.log('⚠️ BOT_TOKEN topilmadi — Telegram bot polling o‘chiq.');
    return;
  }
  await setupBotMenu();
  console.log(`🤖 Telegram bot (@${BOT_USERNAME}) ulandi va xabarlarni kutmoqda...`);
  while (true) {
    try {
      const data = await tgApi('getUpdates', {
        offset: pollingOffset,
        timeout: 25,
        allowed_updates: ['message']
      });
      if (data?.ok && Array.isArray(data.result)) {
        for (const upd of data.result) {
          pollingOffset = Math.max(pollingOffset, upd.update_id + 1);
          await handleTelegramUpdate(upd);
        }
      }
    } catch (err) {
      console.error('Telegram polling xatosi:', err?.message || err);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function sendJson(res, status, obj) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(obj));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 6 * 1024 * 1024) {
        reject(new Error('Body too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && urlPath === '/api/state') {
    return sendJson(res, 200, {
      ok: true,
      state: {
        ...dbState,
        onlineIds: getOnlineUserIds()
      }
    });
  }

  if (req.method === 'POST' && urlPath === '/api/presence/ping') {
    try {
      const body = await readJsonBody(req);
      if (body?.userId) {
        presenceMap.set(String(body.userId), Date.now());
      }
      return sendJson(res, 200, { ok: true, onlineIds: getOnlineUserIds() });
    } catch (e) {
      return sendJson(res, 400, { ok: false });
    }
  }

  if (req.method === 'POST' && urlPath === '/api/presence/offline') {
    try {
      const body = await readJsonBody(req);
      if (body?.userId) {
        presenceMap.delete(String(body.userId));
      }
      return sendJson(res, 200, { ok: true, onlineIds: getOnlineUserIds() });
    } catch (e) {
      return sendJson(res, 400, { ok: false });
    }
  }

  if (req.method === 'GET' && urlPath === '/api/chat') {
    return sendJson(res, 200, {
      ok: true,
      messages: dbState.chatMessages,
      chatLocked: dbState.chatLocked,
      chatClearedAt: dbState.chatClearedAt,
      onlineIds: getOnlineUserIds()
    });
  }

  if (req.method === 'POST' && urlPath === '/api/chat/sync') {
    try {
      const body = await readJsonBody(req);
      if (Array.isArray(body?.messages) && dbState.chatMessages.length === 0 && !dbState.chatClearedAt) {
        dbState.chatMessages = body.messages.slice(-200);
        saveDbToDisk();
      }
      return sendJson(res, 200, {
        ok: true,
        messages: dbState.chatMessages,
        chatLocked: dbState.chatLocked,
        chatClearedAt: dbState.chatClearedAt
      });
    } catch (e) {
      return sendJson(res, 400, { ok: false });
    }
  }

  if (req.method === 'POST' && urlPath === '/api/chat/send') {
    try {
      const body = await readJsonBody(req);
      if (dbState.chatLocked) {
        return sendJson(res, 403, {
          ok: false,
          error: '🔒 Chat guruhi admin tomonidan vaqtincha bloklangan!'
        });
      }
      const text = String(body?.text || '').trim();
      if (!text) {
        return sendJson(res, 400, { ok: false, error: 'Xabar matnini kiriting!' });
      }
      const msgObj = {
        id: 'msg_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        userId: String(body.userId || ''),
        userName: String(body.userName || 'Foydalanuvchi'),
        avatarBase64: body.avatarBase64 || null,
        isAdmin: Boolean(body.isAdmin),
        text: text.slice(0, 800),
        createdAt: new Date().toISOString()
      };
      if (msgObj.userId) {
        presenceMap.set(msgObj.userId, Date.now());
      }
      dbState.chatMessages.push(msgObj);
      if (dbState.chatMessages.length > 200) {
        dbState.chatMessages = dbState.chatMessages.slice(-200);
      }
      saveDbToDisk();
      return sendJson(res, 200, {
        ok: true,
        messages: dbState.chatMessages,
        chatLocked: dbState.chatLocked
      });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: 'Xabar yuborishda xatolik!' });
    }
  }

  if (req.method === 'POST' && urlPath === '/api/chat/toggle-lock') {
    try {
      const body = await readJsonBody(req);
      dbState.chatLocked = Boolean(body?.locked);
      saveDbToDisk();
      return sendJson(res, 200, { ok: true, chatLocked: dbState.chatLocked });
    } catch (e) {
      return sendJson(res, 400, { ok: false });
    }
  }

  if (req.method === 'DELETE' && urlPath.startsWith('/api/chat/')) {
    const msgId = decodeURIComponent(urlPath.slice('/api/chat/'.length));
    if (msgId === 'clear') {
      dbState.chatMessages = [];
      dbState.chatClearedAt = Date.now();
    } else {
      dbState.chatMessages = dbState.chatMessages.filter(m => m.id !== msgId);
    }
    saveDbToDisk();
    return sendJson(res, 200, {
      ok: true,
      messages: dbState.chatMessages,
      chatClearedAt: dbState.chatClearedAt
    });
  }

  if (req.method === 'POST' && urlPath === '/api/users/upsert') {
    try {
      const body = await readJsonBody(req);
      const user = body?.user;
      if (!user || typeof user !== 'object' || !user.id) {
        return sendJson(res, 400, { ok: false, error: 'Invalid user' });
      }
      const cleanPhone = String(user.phone || '').replace(/[\s\-\(\)]/g, '');
      const idx = dbState.users.findIndex(
        u => u.id === user.id || (cleanPhone && String(u.phone || '').replace(/[\s\-\(\)]/g, '') === cleanPhone)
      );
      if (idx !== -1) {
        dbState.users[idx] = { ...dbState.users[idx], ...user };
      } else {
        dbState.users.push(user);
      }
      saveDbToDisk();
      return sendJson(res, 200, { ok: true, users: dbState.users });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: 'Failed to upsert user' });
    }
  }

  if (req.method === 'DELETE' && urlPath.startsWith('/api/users/')) {
    const userId = decodeURIComponent(urlPath.slice('/api/users/'.length));
    dbState.users = dbState.users.filter(u => u.id !== userId);
    saveDbToDisk();
    return sendJson(res, 200, { ok: true, users: dbState.users });
  }

  if (req.method === 'POST' && urlPath === '/api/questions/sync') {
    try {
      const body = await readJsonBody(req);
      if (!Array.isArray(body?.questions)) {
        return sendJson(res, 400, { ok: false, error: 'questions array required' });
      }
      dbState.questions = body.questions;
      saveDbToDisk();
      return sendJson(res, 200, { ok: true, questions: dbState.questions });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: 'Failed to sync questions' });
    }
  }

  if (req.method === 'POST' && urlPath === '/api/config/sync') {
    try {
      const body = await readJsonBody(req);
      if (body.siteConfig && typeof body.siteConfig === 'object') {
        dbState.siteConfig = body.siteConfig;
      }
      if (body.creatorInfo && typeof body.creatorInfo === 'object') {
        dbState.creatorInfo = body.creatorInfo;
      }
      saveDbToDisk();
      return sendJson(res, 200, {
        ok: true,
        siteConfig: dbState.siteConfig,
        creatorInfo: dbState.creatorInfo
      });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: 'Failed to sync config' });
    }
  }

  if (req.method === 'GET' && urlPath === '/api/auth/bot-info') {
    return sendJson(res, 200, {
      ok: true,
      botUsername: BOT_USERNAME,
      botActive: Boolean(BOT_TOKEN)
    });
  }

  if (req.method === 'POST' && urlPath === '/api/auth/verify-code') {
    try {
      cleanupExpiredCodes();
      const body = await readJsonBody(req);
      const code = String(body.code || '').replace(/\s+/g, '');
      if (!code) {
        return sendJson(res, 400, { ok: false, error: 'Iltimos, botdan kelgan kodni kiriting!' });
      }
      const entry = pendingCodes.get(code);
      if (!entry) {
        return sendJson(res, 400, {
          ok: false,
          error: "Kod noto'g'ri yoki muddati tugagan. Botdan qayta kod oling."
        });
      }
      pendingCodes.delete(code);
      const customName = String(body.customName || '').trim();
      return sendJson(res, 200, {
        ok: true,
        user: {
          name: customName || entry.name,
          phone: entry.phone,
          telegramId: entry.telegramId,
          telegramUsername: entry.username
        }
      });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: "Noto'g'ri so'rov." });
    }
  }

  // Static files from dist/
  let safePath = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  if (safePath === '/' || safePath === '\\') {
    safePath = 'index.html';
  } else {
    safePath = safePath.replace(/^[/\\]+/, '');
  }

  let filePath = path.join(DIST_DIR, safePath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Server xatoligi');
      return;
    }
    const headers = {
      'Content-Type': contentType,
      'Cache-Control': ext === '.html'
        ? 'no-store, no-cache, must-revalidate, proxy-revalidate'
        : 'public, max-age=300'
    };
    if (ext === '.html') {
      headers['Pragma'] = 'no-cache';
      headers['Expires'] = '0';
    }
    res.writeHead(200, headers);
    res.end(content);
  });
});

loadDbFromDisk().finally(() => {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`InfoLogik server ishga tushdi: http://0.0.0.0:${PORT}`);
    pollTelegram();
  });
});
