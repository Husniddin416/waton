import React, { useState } from 'react';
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

  // User form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Admin form states
  const [adminName, setAdminName] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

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

  const handleUserSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      onShowToast("❌ Iltimos, ism va telefon raqamingizni kiriting!");
      return;
    }
    const clean = cleanPhoneNumber(phone);
    if (!uzPhoneRegex.test(clean)) {
      onShowToast("❌ Telefon raqam noto'g'ri! Masalan: +998 90 123 45 67");
      return;
    }

    const displayPhone = normalizePhone(phone);
    // Mavjud foydalanuvchini tekshirish
    const foundUser = allUsers.find(
      u => u.phone && cleanPhoneNumber(u.phone) === clean
    );

    if (foundUser) {
      foundUser.name = name.trim();
      foundUser.googleEmail = email.trim() || foundUser.googleEmail || null;
      foundUser.phone = displayPhone;
      onUserLogin(foundUser, false);
      onShowToast(`Xush kelibsiz yana, ${name}! Hisobingiz topildi ✅`);
    } else {
      const newUser = {
        id: 'usr_' + Date.now(),
        name: name.trim(),
        phone: displayPhone,
        googleEmail: email.trim() || null,
        joinedAt: new Date().toISOString().split('T')[0],
        testsCount: 0,
        bestScore: 0,
        totalCorrect: 0,
        totalPoints: 0
      };
      onUserLogin(newUser, false);
      onShowToast(`Xush kelibsiz, ${name}! Yangi hisob yaratildi 🎉`);
    }
    onClose();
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

        {/* PANEL 1: REGULAR USER */}
        {mode === 'user' && (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.2rem' }}>
              Ma'lumotlaringiz sizni eslab qolish, test ballaringizni saqlash va umumiy reytingda qatnashishingiz uchun ishlatiladi.
            </p>

            <button
              type="button"
              className="btn-google"
              onClick={handleGoogleMock}
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Google orqali tezkor kirish</span>
            </button>

            <div className="divider-or">yoki quyidagilarni to'ldiring</div>

            <form onSubmit={handleUserSubmit}>
              <div className="form-group">
                <label>Ismingiz *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Masalan: Sardor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Telefon raqamingiz *</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Google akkaunt / Email (ixtiyoriy)</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
              >
                Saqlash va Kirish ➔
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
