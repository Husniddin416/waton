import React from 'react';

export default function TabsNav({ activeTab, onSelectTab, isAdmin }) {
  return (
    <div className="tabs-nav">
      <button
        className={`tab-btn ${activeTab === 'home' ? 'active' : ''}`}
        onClick={() => onSelectTab('home')}
      >
        🎯 Viktorina / Testlar
      </button>

      <button
        className={`tab-btn ${activeTab === 'riddles' ? 'active' : ''}`}
        onClick={() => onSelectTab('riddles')}
      >
        🧩 Mantiqiy Jumboqlar
      </button>

      <button
        className={`tab-btn tab-btn-tournament ${activeTab === 'tournament' ? 'active' : ''}`}
        onClick={() => onSelectTab('tournament')}
      >
        ⚡ Musobaqa
      </button>

      <button
        className={`tab-btn ${activeTab === 'leaderboard' ? 'active' : ''}`}
        onClick={() => onSelectTab('leaderboard')}
      >
        🏆 Reyting (Top)
      </button>

      <button
        className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
        onClick={() => onSelectTab('chat')}
      >
        💬 Umumiy Chat
      </button>

      {isAdmin && (
        <button
          className={`tab-btn ${activeTab === 'admin' ? 'active' : ''}`}
          onClick={() => onSelectTab('admin')}
        >
          ⚙️ Boshqaruv (Admin)
        </button>
      )}
    </div>
  );
}
