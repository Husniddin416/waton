import { initialQuestionsData } from '../data/questions';

function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    console.warn('localStorage saqlashda xatolik:', key, e);
  }
}

export const USER_STORAGE_KEY = 'infologik_user_data';
export const ALL_USERS_STORAGE_KEY = 'infologik_registered_users';
export const ADMIN_AUTH_KEY = 'infologik_admin_auth';
export const DB_STORAGE_KEY = 'questions_db';
export const ADMIN_PASS_KEY = 'infologik_admin_pass';
export const TOURNAMENT_SCORES_KEY = 'infologik_tournament_scores';
export const THEME_KEY = 'infologik_theme';
export const CREATOR_INFO_KEY = 'infologik_creator_info';
export const SITE_CONFIG_KEY = 'infologik_site_config';

export const defaultCreatorInfo = {
  name: "Muhammaddiyor",
  role: "Full-Stack Dasturchi & Loyiha Muallifi",
  desc: "Ushbu InfoLogik platformasi yoshlarning IT, zamonaviy dasturlash va mantiqiy tafakkurini yuksaltirish uchun maxsus ishlab chiqilgan. Sayt ishlashi, yangi savollar kiritish, hamkorlik yoki takliflar bo'yicha bevosita men bilan bog'lanishingiz mumkin.",
  phone: "+998 88 981 02 06",
  telegramUser: "@DevelopperMuhammad",
  telegramChannel: "@dasturchilar_uchun_foydali",
  photoUrl: "/author.jpg"
};

export const defaultSiteConfig = {
  logoIcon: "⚡",
  logoText: "InfoLogik",
  categories: {
    all: {
      icon: "🌟",
      title: "Barcha savollar",
      desc: "IT, dasturlash va mantiqiy savollar aralash to'plami",
      tag: "Hammasi aralash"
    },
    informatika: {
      icon: "💻",
      title: "IT & Dasturlash",
      desc: "Dasturlash, algoritmlar, tarmoqlar, veb-texnologiyalar",
      tag: "Dasturchilar uchun"
    },
    mantiq: {
      icon: "🧠",
      title: "Mantiqiy savollar",
      desc: "Nostandart fikrlash, ketma-ketliklar, topqirlik testlari",
      tag: "Zukkolar uchun"
    }
  }
};

export function getCreatorInfo() {
  const data = localStorage.getItem(CREATOR_INFO_KEY);
  if (data) {
    try {
      const parsed = JSON.parse(data);
      if (parsed && typeof parsed === 'object') {
        return { ...defaultCreatorInfo, ...parsed };
      }
    } catch (e) {}
  }
  return defaultCreatorInfo;
}

export function saveCreatorInfo(info) {
  safeSetItem(CREATOR_INFO_KEY, JSON.stringify(info));
}

export function getSiteConfig() {
  const data = localStorage.getItem(SITE_CONFIG_KEY);
  if (data) {
    try {
      const parsed = JSON.parse(data);
      if (parsed && typeof parsed === 'object') {
        return {
          ...defaultSiteConfig,
          ...parsed,
          categories: {
            ...defaultSiteConfig.categories,
            ...(parsed.categories || {})
          }
        };
      }
    } catch (e) {}
  }
  return defaultSiteConfig;
}

export function saveSiteConfig(config) {
  safeSetItem(SITE_CONFIG_KEY, JSON.stringify(config));
}

export const defaultDemoUsers = [];

export function getStoredTheme() {
  return localStorage.getItem(THEME_KEY) || 'dark';
}

export function setStoredTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

export function getCurrentUser() {
  const data = localStorage.getItem(USER_STORAGE_KEY);
  if (data) {
    try {
      const parsed = JSON.parse(data);
      return (parsed && typeof parsed === 'object') ? parsed : null;
    } catch (e) {
      return null;
    }
  }
  return null;
}

export function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    // Barcha foydalanuvchilar ro'yxatida ham yangilash
    const all = getAllUsers();
    const idx = all.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      all[idx] = { ...all[idx], ...user };
    } else {
      all.push(user);
    }
    saveAllUsers(all);
  } else {
    localStorage.removeItem(USER_STORAGE_KEY);
  }
}

export function getAllUsers() {
  const data = localStorage.getItem(ALL_USERS_STORAGE_KEY);
  if (data) {
    try {
      let users = JSON.parse(data);
      if (Array.isArray(users)) {
        // Dublikatlarni tozalash (bir xil telefon raqamli akkauntlarni birlashtirish)
        const deduped = [];
        const seenPhones = new Map();

        for (const u of users) {
          if (!u || typeof u !== 'object') continue;
          // Eski 5 ta demo foydalanuvchilarni olib tashlash
          if (typeof u.id === 'string' && u.id.startsWith('usr_demo_')) continue;
          const rawPhone = (u.phone || '').replace(/[\s\-\(\)]/g, '');
          if (!rawPhone) {
            deduped.push({ ...u, name: u.name || 'Foydalanuvchi' });
            continue;
          }
          if (seenPhones.has(rawPhone)) {
            const existingIdx = seenPhones.get(rawPhone);
            const prev = deduped[existingIdx];
            const cleanName = (u.name || '').replace(/\s*\(Admin\)/gi, '').trim()
              || (prev.name || '').replace(/\s*\(Admin\)/gi, '').trim()
              || 'Foydalanuvchi';
            const realPoints = (prev.totalPoints === 9999 ? u.totalPoints : (u.totalPoints === 9999 ? prev.totalPoints : Math.max(prev.totalPoints || 0, u.totalPoints || 0))) || 0;

            deduped[existingIdx] = {
              ...prev,
              ...u,
              id: (prev.id && !prev.id.startsWith('usr_admin_')) ? prev.id : u.id,
              name: cleanName,
              avatarBase64: prev.avatarBase64 || u.avatarBase64 || null,
              totalPoints: realPoints,
              testsCount: Math.max(prev.testsCount || 0, u.testsCount || 0),
              totalCorrect: Math.max(prev.totalCorrect || 0, u.totalCorrect || 0),
              isAdmin: Boolean(prev.isAdmin || u.isAdmin)
            };
          } else {
            seenPhones.set(rawPhone, deduped.length);
            deduped.push(u);
          }
        }

        if (deduped.length !== users.length) {
          localStorage.setItem(ALL_USERS_STORAGE_KEY, JSON.stringify(deduped));
        }
        return deduped;
      }
    } catch (e) {
      console.error(e);
    }
  }
  localStorage.setItem(ALL_USERS_STORAGE_KEY, JSON.stringify(defaultDemoUsers));
  return [...defaultDemoUsers];
}

export function saveAllUsers(users) {
  safeSetItem(ALL_USERS_STORAGE_KEY, JSON.stringify(users));
}

export function isAdminLoggedIn() {
  return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
}

export function setAdminAuth(isAuth) {
  if (isAuth) {
    localStorage.setItem(ADMIN_AUTH_KEY, 'true');
  } else {
    localStorage.removeItem(ADMIN_AUTH_KEY);
  }
}

export function getAdminPassword() {
  return localStorage.getItem(ADMIN_PASS_KEY) || '12345';
}

export function setAdminPassword(newPass) {
  localStorage.setItem(ADMIN_PASS_KEY, newPass);
}

export function getAllQuestions() {
  const stored = localStorage.getItem(DB_STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        // Yangi qo'shilgan 1-bo'lim (106..115) savollarini avtomatik qo'shish
        const hasSection1 = parsed.some(q => q && q.id >= 106 && q.id <= 115);
        if (!hasSection1) {
          const newOnes = initialQuestionsData.filter(q => q.id >= 106 && q.id <= 115);
          const merged = [...parsed, ...newOnes];
          safeSetItem(DB_STORAGE_KEY, JSON.stringify(merged));
          return merged;
        }
        return parsed;
      }
    } catch (e) {
      console.error(e);
    }
  }
  localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(initialQuestionsData));
  return [...initialQuestionsData];
}

export function saveAllQuestions(newList) {
  safeSetItem(DB_STORAGE_KEY, JSON.stringify(newList));
}

export function getTournamentScores() {
  try {
    return JSON.parse(localStorage.getItem(TOURNAMENT_SCORES_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

export function saveTournamentScore(scoreEntry) {
  const scores = getTournamentScores();
  const existingIdx = scores.findIndex(s => s.userId === scoreEntry.userId);
  if (existingIdx !== -1) {
    if (scoreEntry.score > scores[existingIdx].score) {
      scores[existingIdx] = scoreEntry;
    }
  } else {
    scores.push(scoreEntry);
  }
  scores.sort((a, b) => b.score - a.score);
  localStorage.setItem(TOURNAMENT_SCORES_KEY, JSON.stringify(scores));
  return scores;
}

// ============================================================
// SERVER SYNC HELPERS (Barcha qurilmalarda umumiy ma'lumotlar)
// ============================================================
export async function fetchServerState() {
  try {
    const resp = await fetch('/api/state', { cache: 'no-store' });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data?.ok ? data.state : null;
  } catch (e) {
    return null;
  }
}

export async function syncUserToServer(user) {
  if (!user || !user.id) return null;
  try {
    const resp = await fetch('/api/users/upsert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user })
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return Array.isArray(data?.users) ? data.users : null;
  } catch (e) {
    return null;
  }
}

export async function deleteUserFromServer(userId) {
  if (!userId) return null;
  try {
    const resp = await fetch(`/api/users/${encodeURIComponent(userId)}`, {
      method: 'DELETE'
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return Array.isArray(data?.users) ? data.users : null;
  } catch (e) {
    return null;
  }
}

export async function syncQuestionsToServer(questions) {
  if (!Array.isArray(questions)) return null;
  try {
    const resp = await fetch('/api/questions/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questions })
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return Array.isArray(data?.questions) ? data.questions : null;
  } catch (e) {
    return null;
  }
}

export async function syncConfigToServer(payload) {
  try {
    const resp = await fetch('/api/config/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) return null;
    return await resp.json();
  } catch (e) {
    return null;
  }
}
