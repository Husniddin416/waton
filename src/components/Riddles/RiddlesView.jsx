import React, { useState } from 'react';

export default function RiddlesView({ questions, isAdmin }) {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [filterDiff, setFilterDiff] = useState('all');
  const [openHints, setOpenHints] = useState({});
  const [openAnswers, setOpenAnswers] = useState({});

  const toggleHint = (id) => {
    setOpenHints(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAnswer = (id) => {
    setOpenAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const riddles = questions.filter(q => q.type === 'riddle');

  const filtered = riddles.filter(q => {
    const matchSearch = q.question.toLowerCase().includes(search.toLowerCase()) ||
                        (q.subcategory && q.subcategory.toLowerCase().includes(search.toLowerCase()));
    const matchCat = (filterCat === 'all' || q.category === filterCat);
    const matchDiff = (filterDiff === 'all' || q.difficulty === filterDiff);
    return matchSearch && matchCat && matchDiff;
  });

  return (
    <div id="section-riddles">
      <div className="riddles-header">
        <h2>🧩 Mantiqiy Jumboqlar &amp; Boshqotirmalar</h2>
        <p>O'zingiz o'ylab ko'ring, agar topa olmasangiz maslahat yoki yechimni ochib tekshiring!</p>

        <div className="riddle-filters">
          <input
            type="text"
            className="filter-input"
            placeholder="🔍 Jumboq qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="filter-select"
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
          >
            <option value="all">Barcha mavzular</option>
            <option value="mantiq">🧠 Mantiq</option>
            <option value="informatika">💻 IT &amp; Dasturlash</option>
          </select>

          <select
            className="filter-select"
            value={filterDiff}
            onChange={(e) => setFilterDiff(e.target.value)}
          >
            <option value="all">Barcha qiyinlik</option>
            <option value="oson">🟢 Oson</option>
            <option value="orta">🟡 O'rta</option>
            <option value="qiyin">🔴 Qiyin</option>
          </select>
        </div>
      </div>

      <div className="riddles-grid">
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '3rem', color: 'var(--text-muted)' }}>
            Mos keluvchi jumboqlar topilmadi.
          </div>
        ) : (
          filtered.map(q => {
            const isHintOpen = openHints[q.id];
            const isAnsOpen = isAdmin && openAnswers[q.id];

            return (
              <div key={q.id} className="riddle-card">
                <div className="riddle-meta">
                  <span className={`badge-tag ${q.category === 'informatika' ? 'badge-info' : 'badge-logic'}`}>
                    {q.category === 'informatika' ? '💻 IT & Dasturlash' : '🧠 Mantiq'}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {q.subcategory}
                  </span>
                  <span style={{ fontSize: '0.8rem', marginLeft: 'auto', textTransform: 'capitalize' }}>
                    {q.difficulty === 'oson' ? '🟢 Oson' : (q.difficulty === 'orta' ? '🟡 O\'rta' : '🔴 Qiyin')}
                  </span>
                </div>

                <div className="riddle-question">
                  {q.question}
                </div>

                {q.hint && (
                  <div style={{ marginBottom: '1rem' }}>
                    <button
                      className="riddle-btn-hint"
                      onClick={() => toggleHint(q.id)}
                    >
                      💡 {isHintOpen ? 'Maslahatni yashirish' : 'Kichik maslahat (Hint)'}
                    </button>
                    {isHintOpen && (
                      <div className="riddle-hint-box">
                        <strong>Maslahat:</strong> {q.hint}
                      </div>
                    )}
                  </div>
                )}

                {isAdmin && (
                  <div style={{ marginTop: 'auto' }}>
                    <button
                      className="riddle-btn-ans"
                      onClick={() => toggleAnswer(q.id)}
                    >
                      {isAnsOpen ? '👁️ Javobni yashirish' : '👁️ Yechim va javobni ko\'rish (Admin)'}
                    </button>

                    {isAnsOpen && (
                      <div className="riddle-answer-box">
                        <div style={{ fontWeight: 800, color: 'var(--success)', marginBottom: '0.3rem' }}>
                          🎯 To'liq yechim va javob:
                        </div>
                        <p>{q.answer}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
