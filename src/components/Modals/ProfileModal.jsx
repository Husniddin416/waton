import React, { useState, useRef, useEffect } from 'react';
import UserAvatar from '../UserAvatar';
import { getAdminPassword } from '../../utils/storage';

export default function ProfileModal({
  isOpen,
  onClose,
  currentUser,
  isAdmin,
  allUsers,
  onUpdateAvatar,
  onUpdateProfile,
  onAdminLogin,
  onOpenAdminPanel,
  onLogout,
  onShowToast
}) {
  const fileInputRef = useRef(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showAdminInput, setShowAdminInput] = useState(false);
  const [adminPassInput, setAdminPassInput] = useState('');

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setPhone(currentUser.phone || '');
      setEmail(currentUser.googleEmail || '');
    }
    if (!isOpen) {
      setShowAdminInput(false);
      setAdminPassInput('');
    }
  }, [currentUser, isOpen]);

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (!adminPassInput) {
      onShowToast("❌ Admin parolini kiriting!");
      return;
    }
    if (adminPassInput !== getAdminPassword()) {
      setAdminPassInput('');
      onShowToast("❌ Admin paroli noto'g'ri!");
      return;
    }
    setAdminPassInput('');
    setShowAdminInput(false);
    if (onAdminLogin) onAdminLogin();
  };

  if (!isOpen || !currentUser) return null;

  const sorted = [...allUsers].sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));
  const myRank = sorted.findIndex(u => u.id === currentUser.id) + 1;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      onShowToast("❌ Rasm hajmi 2MB dan katta bo'lmasin!");
      return;
    }

    const reader = new FileReader();
    reader.onload = function(evt) {
      const base64 = evt.target.result;
      if (onUpdateAvatar) {
        onUpdateAvatar(base64);
      } else if (onUpdateProfile) {
        onUpdateProfile({ avatarBase64: base64 });
      }
      onShowToast("✅ Profil rasmi muvaffaqiyatli o'zgartirildi!");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      onShowToast("❌ Iltimos, ismingizni kiriting!");
      return;
    }
    if (!phone.trim()) {
      onShowToast("❌ Iltimos, telefon raqamingizni kiriting!");
      return;
    }

    if (onUpdateProfile) {
      onUpdateProfile({
        name: name.trim(),
        phone: phone.trim(),
        googleEmail: email.trim() || null
      });
    }
    setIsEditing(false);
    onShowToast("✅ Shaxsiy ma'lumotlaringiz yangilandi!");
  };

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-card" style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>👤 Foydalanuvchi Profili</h3>
          <button className="btn-icon" onClick={onClose} style={{ width: '36px', height: '36px' }}>✕</button>
        </div>

        {/* PROFIL RASMI VA ASOSIY IDENTIFIKATSIYA */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div
            onClick={() => fileInputRef.current?.click()}
            style={{
              position: 'relative',
              width: '90px',
              height: '90px',
              margin: '0 auto 0.75rem',
              cursor: 'pointer'
            }}
            title="Rasmni o'zgartirish uchun bosing"
          >
            <UserAvatar user={currentUser} size="90px" />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                background: 'var(--primary)',
                color: '#fff',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                border: '2px solid var(--bg-base)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
              }}
            >
              📷
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />

          <button
            type="button"
            className="btn-secondary"
            onClick={() => fileInputRef.current?.click()}
            style={{ padding: '0.35rem 0.85rem', fontSize: '0.8rem', borderRadius: '20px', marginBottom: '0.8rem' }}
          >
            📷 Rasm yuklash
          </button>

          {!isEditing ? (
            <div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {currentUser.name}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.2rem' }}>
                📞 {currentUser.phone}
              </p>
              {currentUser.googleEmail && (
                <p style={{ color: 'var(--primary)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                  ✉️ {currentUser.googleEmail}
                </p>
              )}
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.4rem' }}>
                🗓️ A'zo bo'lingan: {currentUser.joinedAt || '2026-11'}
              </span>

              <div style={{ marginTop: '0.8rem' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsEditing(true)}
                  style={{ padding: '0.45rem 1.1rem', fontSize: '0.85rem', borderRadius: '10px' }}
                >
                  ✏️ Shaxsiy ma'lumotlarni tahrirlash
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} style={{ textAlign: 'left', marginTop: '1rem', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
              <div className="form-group">
                <label>Ism va Familiya</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ismingizni kiriting"
                  required
                />
              </div>

              <div className="form-group">
                <label>Telefon raqam</label>
                <input
                  type="tel"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email yoki Google hisobi (ixtiyoriy)</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                />
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '0.65rem' }}>
                  💾 Saqlash
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsEditing(false)}
                  style={{ flex: 1, justifyContent: 'center', padding: '0.65rem' }}
                >
                  Bekor qilish
                </button>
              </div>
            </form>
          )}
        </div>

        {/* STATISTIKA KARTALARI */}
        <div className="profile-stat-grid">
          <div className="profile-stat-box">
            <div className="profile-stat-num">{currentUser.testsCount || 0} ta</div>
            <div className="profile-stat-label">Yechilgan testlar</div>
          </div>
          <div className="profile-stat-box">
            <div className="profile-stat-num">{currentUser.totalPoints || 0} ball</div>
            <div className="profile-stat-label">To'plangan ball</div>
          </div>
          <div className="profile-stat-box">
            <div className="profile-stat-num">{myRank > 0 ? `#${myRank}` : '-'}</div>
            <div className="profile-stat-label">Reytingdagi o'rin</div>
          </div>
        </div>

        {/* ADMIN KIRISH BO'LIMI */}
        <div style={{
          marginTop: '1.2rem',
          padding: '0.9rem 1rem',
          borderRadius: '14px',
          background: 'rgba(99, 102, 241, 0.07)',
          border: '1px solid rgba(99, 102, 241, 0.25)'
        }}>
          {isAdmin ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#a5b4fc' }}>
                👑 Admin rejimi faol
              </span>
              <button
                type="button"
                className="btn-primary"
                onClick={onOpenAdminPanel}
                style={{ padding: '0.45rem 1rem', fontSize: '0.85rem', borderRadius: '10px' }}
              >
                ⚙️ Admin Panelga o'tish
              </button>
            </div>
          ) : !showAdminInput ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                🔐 Admin huquqi kerakmi?
              </span>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowAdminInput(true)}
                style={{ padding: '0.45rem 0.95rem', fontSize: '0.85rem', borderRadius: '10px' }}
              >
                👑 Admin parolini kiritish
              </button>
            </div>
          ) : (
            <form onSubmit={handleAdminSubmit}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.45rem', color: 'var(--text-secondary)' }}>
                👑 Admin parolini kiriting:
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="password"
                  className="form-control"
                  value={adminPassInput}
                  onChange={(e) => setAdminPassInput(e.target.value)}
                  placeholder="Parol..."
                  autoFocus
                  style={{ flex: 1, padding: '0.55rem 0.85rem' }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '0.55rem 1rem', fontSize: '0.88rem', borderRadius: '10px' }}>
                  Kirish
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => { setShowAdminInput(false); setAdminPassInput(''); }}
                  style={{ padding: '0.55rem 0.85rem', fontSize: '0.88rem', borderRadius: '10px' }}
                >
                  ✕
                </button>
              </div>
            </form>
          )}
        </div>

        {/* HARAKAT TUGMALARI */}
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button
            className="btn-danger"
            onClick={onLogout}
            style={{ flex: 1, justifyContent: 'center', padding: '0.75rem' }}
          >
            🚪 Hisobdan chiqish
          </button>
          <button
            className="btn-secondary"
            onClick={onClose}
            style={{ flex: 1, justifyContent: 'center', padding: '0.75rem' }}
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}
