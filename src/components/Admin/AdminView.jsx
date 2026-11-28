import React, { useState } from 'react';
import UserAvatar from '../UserAvatar';
import { getAdminPassword, setAdminPassword } from '../../utils/storage';

export default function AdminView({
  questions,
  allUsers,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteQuestion,
  onResetQuestions,
  onExportQuestions,
  onDeleteUser,
  onLogoutAdmin,
  onShowToast
}) {
  const [activeSubtab, setActiveSubtab] = useState('questions'); // 'questions' | 'users'

  // Questions filters
  const [qSearch, setQSearch] = useState('');
  const [qFilterCat, setQFilterCat] = useState('all');
  const [qFilterType, setQFilterType] = useState('all');

  // Users filter
  const [userSearch, setUserSearch] = useState('');

  const handleChangePassword = () => {
    const currentPass = prompt("Amaldagi admin parolini kiriting:");
    if (currentPass === null) return;
    if (currentPass !== getAdminPassword()) {
      alert("Amaldagi parol noto'g'ri kiritildi!");
      return;
    }
    const newPass = prompt("Yangi admin parolini kiriting (kamida 4 ta belgi):");
    if (!newPass || newPass.trim().length < 4) {
      alert("Parol bekor qilindi yoki juda qisqa!");
      return;
    }
    setAdminPassword(newPass.trim());
    onShowToast("Admin paroli muvaffaqiyatli o'zgartirildi!");
  };

  const getPoints = (diff) => {
    switch (diff) {
      case 'oson': return 10;
      case 'orta': return 20;
      case 'qiyin': return 30;
      default: return 15;
    }
  };

  // Filter questions
  const filteredQuestions = questions.filter(q => {
    const matchSearch = q.question.toLowerCase().includes(qSearch.toLowerCase()) ||
                        (q.subcategory && q.subcategory.toLowerCase().includes(qSearch.toLowerCase()));
    const matchCat = (qFilterCat === 'all' || q.category === qFilterCat);
    const matchType = (qFilterType === 'all' || q.type === qFilterType);
    return matchSearch && matchCat && matchType;
  });

  // Filter users
  const sortedUsers = [...allUsers].sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));
  const filteredUsers = sortedUsers.filter(u => {
    const s = userSearch.toLowerCase();
    return (u.name && u.name.toLowerCase().includes(s)) ||
           (u.phone && u.phone.toLowerCase().includes(s)) ||
           (u.googleEmail && u.googleEmail.toLowerCase().includes(s));
  });

  return (
    <div id="section-admin">
      <div className="admin-header">
        <div>
          <h2>⚙️ Boshqaruv Paneli (Admin)</h2>
          <p>Savollar bazasini to'liq tahrirlash, yangi testlar qo'shish va foydalanuvchilar ro'yxatini nazorat qilish.</p>
        </div>

        <div className="admin-actions-bar">
          <button className="btn-primary" onClick={onOpenAddModal}>
            ➕ Yangi savol qo'shish
          </button>
          <button className="btn-secondary" onClick={handleChangePassword}>
            🔑 Parolni o'zgartirish
          </button>
          <button className="btn-secondary" onClick={onExportQuestions}>
            📥 JSON yuklab olish
          </button>
          <button className="btn-secondary" onClick={onResetQuestions}>
            🔄 Bazani tiklash
          </button>
          <button className="btn-danger" onClick={onLogoutAdmin}>
            🚪 Chiqish
          </button>
        </div>
      </div>

      {/* ADMIN SUB-TABS */}
      <div className="admin-subtabs">
        <button
          className={`admin-subtab-btn ${activeSubtab === 'questions' ? 'active' : ''}`}
          onClick={() => setActiveSubtab('questions')}
        >
          📝 Savollar bazasi ({questions.length})
        </button>
        <button
          className={`admin-subtab-btn ${activeSubtab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveSubtab('users')}
        >
          👥 Foydalanuvchilar ({allUsers.length})
        </button>
      </div>

      {/* SUBTAB 1: QUESTIONS */}
      {activeSubtab === 'questions' && (
        <div id="admin-subtab-questions">
          <div className="admin-controls">
            <input
              type="text"
              className="admin-search-input"
              placeholder="🔍 Savol matni yoki mavzu bo'yicha qidirish..."
              value={qSearch}
              onChange={(e) => setQSearch(e.target.value)}
            />

            <select
              className="admin-filter-select"
              value={qFilterCat}
              onChange={(e) => setQFilterCat(e.target.value)}
            >
              <option value="all">Barcha kategoriyalar</option>
              <option value="informatika">💻 Informatika</option>
              <option value="mantiq">🧠 Mantiq</option>
            </select>

            <select
              className="admin-filter-select"
              value={qFilterType}
              onChange={(e) => setQFilterType(e.target.value)}
            >
              <option value="all">Barcha turlar</option>
              <option value="quiz">🎯 Test (Quiz)</option>
              <option value="riddle">🧩 Jumboq (Riddle)</option>
            </select>

            <div className="admin-count-badge">
              {filteredQuestions.length} ta savol
            </div>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '50px' }}>ID</th>
                  <th style={{ width: '120px' }}>Kategoriya</th>
                  <th style={{ width: '100px' }}>Turi</th>
                  <th>Savol va javob</th>
                  <th style={{ width: '90px' }}>Qiyinlik</th>
                  <th style={{ width: '150px' }}>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuestions.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                      Savollar topilmadi.
                    </td>
                  </tr>
                ) : (
                  filteredQuestions.map(q => {
                    const isQuiz = q.type === 'quiz';
                    const pts = getPoints(q.difficulty);

                    return (
                      <tr key={q.id}>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>#{q.id}</td>
                        <td>
                          {q.category === 'informatika' ? (
                            <span className="badge-tag badge-info">💻 IT</span>
                          ) : (
                            <span className="badge-tag badge-logic">🧠 Mantiq</span>
                          )}
                        </td>
                        <td>
                          {isQuiz ? (
                            <span className="badge-tag badge-quiz">Test</span>
                          ) : (
                            <span className="badge-tag badge-riddle">Jumboq</span>
                          )}
                        </td>
                        <td style={{ maxWidth: '380px' }}>
                          <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{q.question}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            {isQuiz ? (
                              <>To'g'ri: <strong>{q.options ? q.options[q.correctIndex] : ''}</strong> (+{pts} ball)</>
                            ) : (
                              <>Yechim: <em>{q.answer ? q.answer.substring(0, 45) + '...' : ''}</em></>
                            )}
                          </div>
                        </td>
                        <td style={{ textTransform: 'capitalize', fontSize: '0.85rem' }}>
                          {q.difficulty || 'orta'}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.4rem' }}>
                            <button
                              className="btn-sm-edit"
                              onClick={() => onOpenEditModal(q)}
                            >
                              ✏️ Tahrirlash
                            </button>
                            <button
                              className="btn-sm-danger"
                              onClick={() => onDeleteQuestion(q.id)}
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: USERS */}
      {activeSubtab === 'users' && (
        <div id="admin-subtab-users">
          <div className="admin-controls">
            <input
              type="text"
              className="admin-search-input"
              placeholder="🔍 Foydalanuvchi ismi, telefon yoki email qidirish..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
            />
            <div className="admin-count-badge">
              {filteredUsers.length} ta foydalanuvchi
            </div>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>O'rin</th>
                  <th>Ism va Foydalanuvchi</th>
                  <th>Telefon Raqami</th>
                  <th>Google Hisobi / Email</th>
                  <th>To'plagan Balli</th>
                  <th>Testlar soni</th>
                  <th style={{ width: '100px' }}>Amal</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                      Foydalanuvchilar topilmadi.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u, idx) => {
                    const rank = idx + 1;

                    return (
                      <tr key={u.id || idx}>
                        <td style={{ fontWeight: 800 }}>#{rank}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <UserAvatar user={u} size="30px" />
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                              <strong>{u.name}</strong>
                              {u.isAdmin && (
                                <span style={{
                                  background: 'rgba(245, 158, 11, 0.2)',
                                  color: '#f59e0b',
                                  fontSize: '0.7rem',
                                  fontWeight: 800,
                                  padding: '2px 6px',
                                  borderRadius: '4px',
                                  border: '1px solid rgba(245, 158, 11, 0.4)'
                                }}>
                                  👑 ADMIN
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>{u.phone || 'Kiritilmagan'}</td>
                        <td>
                          {u.googleEmail ? (
                            <span style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>{u.googleEmail}</span>
                          ) : (
                            <span style={{ color: 'var(--text-muted)' }}>-</span>
                          )}
                        </td>
                        <td>
                          <span className="points-pill">{u.totalPoints || 0} ball</span>
                        </td>
                        <td>{u.testsCount || 0} ta</td>
                        <td>
                          <button
                            className="btn-sm-danger"
                            onClick={() => onDeleteUser(u.id)}
                            title="O'chirish"
                          >
                            🗑️ O'chirish
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
