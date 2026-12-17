import React from 'react';
import UserAvatar from '../UserAvatar';

export default function LeaderboardView({ allUsers, currentUser, onlineIds = [], onOpenAuth }) {
  const onlineSet = new Set(onlineIds);
  const sorted = [...allUsers].sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));

  const top1 = sorted[0];
  const top2 = sorted[1];
  const top3 = sorted[2];

  const myRank = currentUser ? sorted.findIndex(u => u.id === currentUser.id) + 1 : 0;

  return (
    <div id="section-leaderboard">
      <div className="leaderboard-header">
        <h2>🏆 Umumiy Reyting Peshqadamlari</h2>
        <p>Testlarni yeching, qiyin savollardan maksimal ballar to'plang va peshqadamlar qatoridan joy oling!</p>
      </div>

      {/* MY RANK BANNER */}
      <div className="my-rank-banner" id="my-rank-banner-box">
        {currentUser ? (
          <>
            <div className="my-rank-info">
              <UserAvatar user={currentUser} size="44px" />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>
                  {currentUser.name} (Siz)
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Jami to'plangan: <strong>{currentUser.totalPoints || 0} ball</strong> • Yechilgan savollar: {currentUser.totalCorrect || 0} ta
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block' }}>
                Reytingdagi o'rningiz:
              </span>
              <span className="my-rank-num">
                #{myRank > 0 ? myRank : sorted.length + 1}
              </span>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <strong>Reytingda o'z o'rningizni ko'rmoqchimisiz?</strong>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                Hisobingizga kiring va testlarni yechib yuqori o'rinlarni egallang!
              </p>
            </div>
            <button className="btn-primary" onClick={() => onOpenAuth('user')} style={{ padding: '0.5rem 1.2rem' }}>
              Kirish ➔
            </button>
          </div>
        )}
      </div>

      {/* TOP 3 PODIUM */}
      <div className="podium-grid">
        {/* 2-o'rin (Kumush) */}
        {top2 && (
          <div className="podium-card second">
            <div className="podium-rank-badge">🥈</div>
            <div className="podium-name">{top2.name}</div>
            <div className="podium-points">{top2.totalPoints || 0} ball</div>
            <div className="podium-sub">{top2.testsCount || 0} ta test • {top2.totalCorrect || 0} ta to'g'ri</div>
          </div>
        )}

        {/* 1-o'rin (Oltin) */}
        {top1 && (
          <div className="podium-card first">
            <div className="podium-rank-badge">🥇</div>
            <div className="podium-name">{top1.name}</div>
            <div className="podium-points">{top1.totalPoints || 0} ball</div>
            <div className="podium-sub">{top1.testsCount || 0} ta test • {top1.totalCorrect || 0} ta to'g'ri</div>
          </div>
        )}

        {/* 3-o'rin (Bronza) */}
        {top3 && (
          <div className="podium-card third">
            <div className="podium-rank-badge">🥉</div>
            <div className="podium-name">{top3.name}</div>
            <div className="podium-points">{top3.totalPoints || 0} ball</div>
            <div className="podium-sub">{top3.testsCount || 0} ta test • {top3.totalCorrect || 0} ta to'g'ri</div>
          </div>
        )}
      </div>

      {/* TO'LIQ REYTING JADVALI */}
      <div className="admin-table-container" style={{ marginTop: '2rem' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '80px' }}>O'rin</th>
              <th>Foydalanuvchi</th>
              <th>Yechilgan testlar</th>
              <th>To'g'ri javoblar</th>
              <th style={{ textAlign: 'right' }}>Umumiy ball</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((user, idx) => {
              const rank = idx + 1;
              let medal = `#${rank}`;
              if (rank === 1) medal = '🥇 1-o\'rin';
              else if (rank === 2) medal = '🥈 2-o\'rin';
              else if (rank === 3) medal = '🥉 3-o\'rin';

              const isCurrent = currentUser && currentUser.id === user.id;
              const isOnline = onlineSet.has(user.id);

              return (
                <tr
                  key={user.id || idx}
                  style={isCurrent ? { background: 'rgba(99, 102, 241, 0.12)', fontWeight: 700 } : {}}
                >
                  <td style={{ fontWeight: 800, fontSize: '1.05rem' }}>{medal}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                      <UserAvatar user={user} size="28px" />
                      <span>
                        {user.name} {isCurrent && <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>(Siz)</span>}
                      </span>
                      <span className={`presence-badge ${isOnline ? 'online' : 'offline'}`}>
                        {isOnline ? '🟢 Online' : '⚫ Oflayn'}
                      </span>
                    </div>
                  </td>
                  <td>{user.testsCount || 0} ta</td>
                  <td>{user.totalCorrect || 0} ta</td>
                  <td style={{ textAlign: 'right' }}>
                    <span className="points-pill">{user.totalPoints || 0} ball</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
