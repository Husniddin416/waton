import React from 'react';

export default function CreatorCard({ creatorInfo }) {
  const info = creatorInfo || {
    name: "Muhammaddiyor",
    role: "Full-Stack Dasturchi & Loyiha Muallifi",
    desc: "Ushbu InfoLogik platformasi yoshlarning IT, zamonaviy dasturlash va mantiqiy tafakkurini yuksaltirish uchun maxsus ishlab chiqilgan. Sayt ishlashi, yangi savollar kiritish, hamkorlik yoki takliflar bo'yicha bevosita men bilan bog'lanishingiz mumkin.",
    phone: "+998 88 981 02 06",
    telegramUser: "@DevelopperMuhammad",
    telegramChannel: "@dasturchilar_uchun_foydali",
    photoUrl: "/author.jpg"
  };

  const getTgUserLink = (u) => {
    if (!u) return '#';
    if (u.startsWith('http')) return u;
    const clean = u.replace('@', '');
    return `https://t.me/${clean}`;
  };

  const getCleanPhone = (p) => (p || '').replace(/[\s\-\(\)]/g, '');

  return (
    <section className="creator-section" id="section-creator">
      <div className="creator-card">
        <div className="creator-avatar-wrap">
          <img
            src={info.photoUrl || '/author.jpg'}
            alt={`Loyiha Dasturchisi ${info.name}`}
            className="creator-avatar-img"
          />
          <div className="creator-status-badge">
            <span className="creator-status-dot"></span>
            Loyiha Yaratuvchisi
          </div>
        </div>

        <div className="creator-info">
          <div className="creator-top-badge">
            <span>⚡ Mas'ul Shaxs &amp; Asoschi</span>
          </div>
          <h2 className="creator-name">{info.name}</h2>
          <div className="creator-role">
            <span>💻</span> {info.role}
          </div>
          <p className="creator-desc">
            {info.desc}
          </p>

          <div className="creator-contacts">
            {info.telegramUser && (
              <a
                href={getTgUserLink(info.telegramUser)}
                target="_blank"
                rel="noreferrer"
                className="creator-contact-pill creator-btn-telegram"
                title={`Telegram shaxsiy profil: ${info.telegramUser}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
                <span>{info.telegramUser.startsWith('@') ? info.telegramUser : `@${info.telegramUser}`}</span>
              </a>
            )}

            {info.telegramChannel && (
              <a
                href={getTgUserLink(info.telegramChannel)}
                target="_blank"
                rel="noreferrer"
                className="creator-contact-pill"
                title={`Telegram kanalimiz: ${info.telegramChannel}`}
                style={{ background: 'rgba(0, 136, 204, 0.12)', borderColor: 'rgba(0, 136, 204, 0.35)', color: '#38bdf8' }}
              >
                <span>📢</span>
                <span>Telegram Kanalimiz</span>
              </a>
            )}

            {info.phone && (
              <a
                href={`tel:${getCleanPhone(info.phone)}`}
                className="creator-contact-pill"
                title={`Qo'ng'iroq qilish: ${info.phone}`}
              >
                <span>📞</span>
                <span>{info.phone}</span>
              </a>
            )}

            <span
              className="creator-contact-pill"
              style={{ opacity: 0.85, cursor: 'default' }}
              title="Tizim himoyasi"
            >
              <span>🛡️</span>
              <span>Sayt xavfsizligi va nazorati</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
