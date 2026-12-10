import React, { useState, useEffect } from 'react';
import { getAdminPassword, setAdminAuth } from '../../utils/storage';

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = 'user',
  currentUser,
  isAdmin,
  allUsers,
  onUserLogin,
  onShowToast
}) {
  const [mode, setMode] = useState(initialMode);

  // Telegram Bot Auth states
  const [botUsername, setBotUsername] = useState('Wqut_bot');
  const [tgCode, setTgCode] = useState('');
  const [name, setName] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Admin form states
  const [adminName, setAdminName] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    fetch('/api/auth/bot-info')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.botUsername) setBotUsername(data.botUsername);
      })
      .catch(() => {});
  }, [isOpen]);

  if (!isOpen) return null;

  const canClose = Boolean(currentUser || isAdmin);

  const cleanPhoneNumber = (p) => p.replace(/[\s\-\(\)]/g, '');
  const uzPhoneRegex = /^(\+998|998|0)?(33|50|55|71|77|88|90|91|93|94|95|97|98|99)\d{7}$/;

  const normalizePhone = (p) => {
    let clean = cleanPhoneNumber(p);
    if (clean.startsWith('0')) clean = '+998' + clean.slice(1);
    else if (clean.startsWith('998')) clean = '+' + clean;
    else if (!clean.startsWith('+')) clean = '+998' + clean;
    return clean.replace(/(\+998)(\d{2})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
  };

  const handleTelegramCodeSubmit = async (e) => {
    e.preventDefault();
    const cleanedCode = tgCode.replace(/\s+/g, '');
    if (!cleanedCode || cleanedCode.length < 4) {
      onShowToast("❌ Iltimos, Telegram botdan kelgan 6 xonali kodni kiriting!");
      return;
    }

    setIsVerifying(true);
    try {
      const resp = await fetch('/api/auth/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: cleanedCode,
          customName: name.trim()
        })
      });
      const data = await resp.json();

      if (!resp.ok || !data?.ok || !data?.user) {
        onShowToast(`❌ ${data?.error || "Kod noto'g'ri yoki eskirgan!"}`);
        return;
      }

      const tgUser = data.user;
      const clean = cleanPhoneNumber(tgUser.phone);
      const foundUser = allUsers.find(
        u => u.phone && cleanPhoneNumber(u.phone) === clean
      );

      if (foundUser) {
        const updatedUser = {
          ...foundUser,
          name: name.trim() || foundUser.name || tgUser.name,
          phone: tgUser.phone,
          telegramId: tgUser.telegramId,
          telegramUsername: tgUser.telegramUsername || foundUser.telegramUsername
        };
        onUserLogin(updatedUser, false);
        onShowToast(`✅ Xush kelibsiz, ${updatedUser.name}!`);
      } else {
        const newUser = {
          id: 'usr_' + Date.now(),
          name: tgUser.name,
          phone: tgUser.phone,
          telegramId: tgUser.telegramId,
          telegramUsername: tgUser.telegramUsername || null,
          joinedAt: new Date().toISOString().split('T')[0],
          testsCount: 0,
          bestScore: 0,
          totalCorrect: 0,
          totalPoints: 0
        };
        onUserLogin(newUser, false);
        onShowToast(`🎉 Xush kelibsiz, ${newUser.name}! Telegram orqali kirildi.`);
      }

      setTgCode('');
      onClose();
    } catch (err) {
      onShowToast("❌ Server bilan bog'lanib bo'lmadi. Server ishlayotganini tekshiring.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (!adminName.trim() || !adminPhone.trim()) {
      onShowToast("❌ Admin ismi va telefon raqamini kiritish majburiy!");
      return;
    }
    const clean = cleanPhoneNumber(adminPhone);
    if (!uzPhoneRegex.test(clean)) {
      onShowToast("❌ Telefon raqam noto'g'ri! Masalan: +998 90 123 45 67");
      return;
    }

    if (adminPassword !== getAdminPassword()) {
      setAdminPassword('');
      onShowToast("❌ Admin paroli noto'g'ri! Qayta urinib ko'ring.");
      return;
    }

    const displayPhone = normalizePhone(adminPhone);
    const foundUser = allUsers.find(
      u => u.phone && cleanPhoneNumber(u.phone) === clean
    );

    let activeAdminUser;
    if (foundUser) {
      foundUser.name = adminName.trim();
      foundUser.phone = displayPhone;
      foundUser.isAdmin = true;
      activeAdminUser = foundUser;
    } else {
      activeAdminUser = {
        id: 'usr_' + Date.now(),
        name: adminName.trim(),
        phone: displayPhone,
        isAdmin: true,
        joinedAt: new Date().toISOString().split('T')[0],
        testsCount: 0,
        bestScore: 0,
        totalCorrect: 0,
        totalPoints: 0
      };
    }

    setAdminAuth(true);
    onUserLogin(activeAdminUser, true);
    onShowToast(`👑 Xush kelibsiz, ${adminName}! Boshqaruv paneli ochildi.`);
    onClose();
  };

  const handleGoogleMock = () => {
    const googleEmail = prompt("Google hisobingiz email manzilini kiriting (ixtiyoriy):", "foydalanuvchi@gmail.com");
    if (!googleEmail) return;
    const autoName = googleEmail.includes('@') ? googleEmail.split('@')[0] : "Foydalanuvchi";
    const autoPhone = "+998 90 000 00 00";
    const clean = cleanPhoneNumber(autoPhone);

    const foundUser = allUsers.find(u => u.googleEmail === googleEmail);
    if (foundUser) {
      onUserLogin(foundUser, false);
      onShowToast(`Google hisobi orqali kirildi: ${foundUser.name} ✅`);
    } else {
      const newUser = {
        id: 'usr_g_' + Date.now(),
        name: autoName.charAt(0).toUpperCase() + autoName.slice(1),
        phone: autoPhone,
        googleEmail: googleEmail,
        joinedAt: new Date().toISOString().split('T')[0],
        testsCount: 0,
        bestScore: 0,
        totalCorrect: 0,
        totalPoints: 0
      };
      onUserLogin(newUser, false);
      onShowToast(`Google hisobi orqali yangi profil yaratildi 🎉`);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card" style={{ maxWidth: '470px' }}>
        <div className="modal-header">
          <h3 style={{ fontSize: '1.3rem' }}>
            {mode === 'admin' ? '🔐 Admin Kirish' : 'Tizimga kirish'}
          </h3>
          {canClose && (
            <button
              className="btn-icon"
              onClick={onClose}
              style={{ width: '32px', height: '32px' }}
            >
              ✕
            </button>
          )}
        </div>

        {/* ROLE SWITCHER TABS */}
        <div className="auth-role-tabs">
          <button
            type="button"
            className={`auth-role-btn ${mode === 'user' ? 'active' : ''}`}
            onClick={() => setMode('user')}
          >
            👤 Foydalanuvchi
          </button>
          <button
            type="button"
            className={`auth-role-btn ${mode === 'admin' ? 'active' : ''}`}
            id="tab-auth-admin"
            onClick={() => setMode('admin')}
          >
            🔐 Admin Kirish
          </button>
        </div>

        {/* PANEL 1: REGULAR USER (TELEGRAM BOT ORQALI KIRISH) */}
        {mode === 'user' && (
          <div>
            <div style={{
              background: 'rgba(56, 189, 248, 0.08)',
              border: '1px solid rgba(56, 189, 248, 0.28)',
              borderRadius: '14px',
              padding: '1rem',
              marginBottom: '1.1rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                <strong>1-qadam:</strong> Telegram botga o'ting, <strong>Start</strong> bosing va <strong>📱 Telefon raqamni yuborish</strong> tugmasini bosing — bot sizga kod beradi.
              </div>
              <a
                href={`https://t.me/${botUsername}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  background: 'linear-gradient(135deg, #0088cc, #0ea5e9)',
                  boxShadow: '0 4px 16px rgba(14, 165, 233, 0.35)'
                }}
              >
                ✈️ @{botUsername} botga o'tish
              </a>
            </div>

            <form onSubmit={handleTelegramCodeSubmit}>
              <div className="form-group">
                <label>2-qadam: Botdan kelgan 6 xonali kod *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  className="form-control"
                  placeholder="Masalan: 482910"
                  value={tgCode}
                  onChange={(e) => setTgCode(e.target.value.replace(/\D/g, ''))}
                  required
                  style={{
                    textAlign: 'center',
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    letterSpacing: '0.35rem'
                  }}
                />
              </div>

              <div className="form-group">
                <label>Ismingiz (ixtiyoriy)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Bo'sh qoldirilsa Telegram ismingiz olinadi"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={isVerifying}
                style={{ width: '100%', justifyContent: 'center', marginTop: '0.75rem' }}
              >
                {isVerifying ? '⏳ Tekshirilmoqda...' : '✅ Tasdiqlash va Kirish ➔'}
              </button>
            </form>
          </div>
        )}

        {/* PANEL 2: ADMIN */}
        {mode === 'admin' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🔐</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Tizimni to'liq boshqarish, savollar bazasini tahrirlash va barcha foydalanuvchilar ma'lumotlarini ko'rish uchun maxsus boshqaruvchi parolini kiriting.
              </p>
            </div>

            <form onSubmit={handleAdminSubmit}>
              <div className="form-group">
                <label>Admin ismi *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ismingizni kiriting..."
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Admin telefon raqami *</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+998 90 123 45 67"
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Admin maxfiy paroli *</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Maxfiy parolni kiriting..."
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  marginTop: '1.2rem',
                  background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                  boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)'
                }}
              >
                🔐 Admin sifatida kirish ➔
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
