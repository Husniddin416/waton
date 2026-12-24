import React from 'react';
import UserAvatar from './UserAvatar';

export default function Header({
  currentUser,
  isAdmin,
  theme,
  siteConfig,
  canInstallPwa,
  onInstallPwa,
  onToggleTheme,
  onOpenAuth,
  onOpenProfile,
  onOpenAdmin,
  onScrollToAuthor
}) {
  const isImageIcon = siteConfig?.logoIcon && (
    siteConfig.logoIcon.startsWith('data:') ||
    siteConfig.logoIcon.startsWith('http') ||
    siteConfig.logoIcon.startsWith('/')
  );

  return (
    <header>
      <div className="container nav-wrap">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="logo-badge" style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {isImageIcon ? (
              <img src={siteConfig.logoIcon} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
            ) : (
              siteConfig?.logoIcon || '⚡'
            )}
          </div>
          <span>
            {siteConfig?.logoText || 'InfoLogik'}
          </span>
        </div>

        <div className="header-actions">
          {/* USER BADGE (Kirgan bo'lsa) */}
          {currentUser ? (
            <div
              className="user-profile-badge"
              onClick={onOpenProfile}
              title="Profilni ko'rish va ma'lumotlarni o'zgartirish"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpenProfile(); }}
            >
              <UserAvatar user={currentUser} size="28px" />
              <span className="user-name-label">{currentUser.name}</span>
              <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>✏️</span>
            </div>
          ) : (
            <button
              className="btn-primary"
              onClick={() => onOpenAuth('user')}
              style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
            >
              👤 Kirish
            </button>
          )}

          {/* ADMIN PANEL BUTTON (Faqat admin bo'lib kirganda ko'rinadi) */}
          {isAdmin && (
            <button
              className="btn-secondary"
              onClick={onOpenAdmin}
              style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
            >
              ⚙️ Admin Panel
            </button>
          )}

          {/* AUTHOR / TEGISHLI ODAM BUTTON */}
          <button
            className="btn-secondary"
            onClick={onScrollToAuthor}
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
            title="Loyiha muallifi va mas'ul shaxs"
          >
            👨‍💻 Muallif
          </button>

          {/* PWA INSTALL BUTTON */}
          {canInstallPwa && (
            <button
              className="btn-primary"
              onClick={onInstallPwa}
              style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}
              title="Saytni telefonga ilova sifatida o'rnatish"
            >
              📲 Ilova o'rnatish
            </button>
          )}

          {/* THEME TOGGLE */}
          <button
            className="btn-icon"
            onClick={onToggleTheme}
            title="Mavzuni o'zgartirish"
          >
            <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
