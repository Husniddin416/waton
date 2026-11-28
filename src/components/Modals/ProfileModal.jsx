import React, { useRef } from 'react';
import UserAvatar from '../UserAvatar';

export default function ProfileModal({
  isOpen,
  onClose,
  currentUser,
  allUsers,
  onUpdateAvatar,
  onLogout,
  onShowToast
}) {
  const fileInputRef = useRef(null);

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
      onUpdateAvatar(base64);
      onShowToast("✅ Profil rasmi muvaffaqiyatli o'zgartirildi!");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card" style={{ maxWidth: '480px' }}>
        <div className="modal-header">
          <h3 style={{ fontSize: '1.3rem' }}>Foydalanuvchi Profili</h3>
          <button className="btn-icon" onClick={onClose} style={{ width: '32px', height: '32px' }}>✕</button>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          {/* Profil rasmi — bosib o'zgartirish mumkin */}
          <div
            onClick={() => fileInputRef.current?.click()}
            style={{
              position: 'relative',
              width: '80px',
              height: '80px',
              margin: '0 auto 0.75rem',
              cursor: 'pointer'
            }}
          >
            <UserAvatar user={currentUser} size="80px" />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                background: 'var(--primary)',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                border: '2px solid var(--bg-base)'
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

          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '-0.3rem', marginBottom: '0.6rem' }}>
            📷 Rasmga bosib o'zgartiring
          </p>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{currentUser.name}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            {currentUser.phone}
          </p>
          {currentUser.googleEmail && (
            <p style={{ color: 'var(--secondary)', fontSize: '0.85rem' }}>
              {currentUser.googleEmail}
            </p>
          )}
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.3rem' }}>
            A'zo bo'lingan: {currentUser.joinedAt || '2026-11'}
          </span>
        </div>

        {/* Statistika kartalari */}
        <div className="profile-stat-grid">
          <div className="profile-stat-box">
            <div className="profile-stat-num">{currentUser.testsCount || 0}</div>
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

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button
            className="btn-danger"
            onClick={onLogout}
            style={{ flex: 1, justifyContent: 'center' }}
          >
            Hisobdan chiqish
          </button>
          <button
            className="btn-secondary"
            onClick={onClose}
            style={{ flex: 1, justifyContent: 'center' }}
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}
