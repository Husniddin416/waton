import React, { useState, useRef, useEffect } from 'react';
import UserAvatar from '../UserAvatar';
import { getAdminPassword, setAdminPassword } from '../../utils/storage';

export default function AdminView({
  questions,
  allUsers,
  onlineIds = [],
  siteConfig,
  onUpdateSiteConfig,
  creatorInfo,
  onUpdateCreatorInfo,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteQuestion,
  onResetQuestions,
  onExportQuestions,
  onDeleteUser,
  onLogoutAdmin,
  onShowToast
}) {
  const [activeSubtab, setActiveSubtab] = useState('questions'); // 'questions' | 'users' | 'settings'

  // Questions filters
  const [qSearch, setQSearch] = useState('');
  const [qFilterCat, setQFilterCat] = useState('all');
  const [qFilterType, setQFilterType] = useState('all');

  // Users filter
  const [userSearch, setUserSearch] = useState('');

  // Password change form
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  // Site config form
  const [logoIcon, setLogoIcon] = useState('⚡');
  const [logoText, setLogoText] = useState('InfoLogik');
  const logoFileInputRef = useRef(null);

  // Creator info form
  const [cName, setCName] = useState('Muhammaddiyor');
  const [cRole, setCRole] = useState('Full-Stack Dasturchi & Loyiha Muallifi');
  const [cDesc, setCDesc] = useState('');
  const [cPhone, setCPhone] = useState('+998 88 981 02 06');
  const [cTgUser, setCTgUser] = useState('@DevelopperMuhammad');
  const [cTgChannel, setCTgChannel] = useState('@dasturchilar_uchun_foydali');
  const [cPhoto, setCPhoto] = useState('/author.jpg');
  const creatorFileInputRef = useRef(null);

  useEffect(() => {
    if (siteConfig) {
      setLogoIcon(siteConfig.logoIcon || '⚡');
      setLogoText(siteConfig.logoText || 'InfoLogik');
    }
  }, [siteConfig]);

  useEffect(() => {
    if (creatorInfo) {
      setCName(creatorInfo.name || 'Muhammaddiyor');
      setCRole(creatorInfo.role || 'Full-Stack Dasturchi & Loyiha Muallifi');
      setCDesc(creatorInfo.desc || '');
      setCPhone(creatorInfo.phone || '+998 88 981 02 06');
      setCTgUser(creatorInfo.telegramUser || '@DevelopperMuhammad');
      setCTgChannel(creatorInfo.telegramChannel || '@dasturchilar_uchun_foydali');
      setCPhoto(creatorInfo.photoUrl || '/author.jpg');
    }
  }, [creatorInfo]);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (oldPass !== getAdminPassword()) {
      onShowToast("❌ Amaldagi admin paroli noto'g'ri kiritildi!");
      return;
    }
    if (newPass.trim().length < 4) {
      onShowToast("❌ Yangi parol kamida 4 ta belgidan iborat bo'lishi kerak!");
      return;
    }
    if (newPass !== confirmPass) {
      onShowToast("❌ Yangi parollar bir-biriga mos kelmadi!");
      return;
    }

    setAdminPassword(newPass.trim());
    setOldPass('');
    setNewPass('');
    setConfirmPass('');
    onShowToast("✅ Admin paroli muvaffaqiyatli yangilandi!");
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      onShowToast("❌ Logotip rasm hajmi 2MB dan katta bo'lmasin!");
      return;
    }
    const reader = new FileReader();
    reader.onload = (evt) => {
      setLogoIcon(evt.target.result);
      onShowToast("Logotip rasmi yuklandi. Saqlash tugmasini bosing.");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSiteConfig = (e) => {
    e.preventDefault();
    const updated = {
      logoIcon: logoIcon.trim() || '⚡',
      logoText: logoText.trim() || 'InfoLogik'
    };
    onUpdateSiteConfig(updated);
    onShowToast("✅ Sayt logotipi va ma'lumotlari yangilandi!");
  };

  const handleCreatorPhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      onShowToast("❌ Rasm hajmi 3MB dan katta bo'lmasin!");
      return;
    }
    const reader = new FileReader();
    reader.onload = (evt) => {
      setCPhoto(evt.target.result);
      onShowToast("Yangi muallif rasmi yuklandi. Saqlash tugmasini bosing.");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCreatorInfo = (e) => {
    e.preventDefault();
    if (!cName.trim()) {
      onShowToast("❌ Muallif ismini kiriting!");
      return;
    }

    const updated = {
      name: cName.trim(),
      role: cRole.trim(),
      desc: cDesc.trim(),
      phone: cPhone.trim(),
      telegramUser: cTgUser.trim(),
      telegramChannel: cTgChannel.trim(),
      photoUrl: cPhoto
    };
    onUpdateCreatorInfo(updated);
    onShowToast("✅ Muallif ma'lumotlari muvaffaqiyatli saqlandi!");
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

  const isImageIcon = logoIcon && (
    logoIcon.startsWith('data:') || logoIcon.startsWith('http') || logoIcon.startsWith('/')
  );

  return (
    <div id="section-admin">
      <div className="admin-header">
        <div>
          <h2>⚙️ Boshqaruv Paneli (Admin)</h2>
          <p>Savollar bazasi, sayt logotipi, muallif ma'lumotlari va foydalanuvchilarni to'liq nazorat qilish.</p>
        </div>

        <div className="admin-actions-bar">
          <button className="btn-primary" onClick={onOpenAddModal}>
            ➕ Yangi savol qo'shish
          </button>
          <button className="btn-secondary" onClick={() => setActiveSubtab('settings')}>
            ⚙️ Sozlamalar &amp; Parol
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
        <button
          className={`admin-subtab-btn ${activeSubtab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveSubtab('settings')}
        >
          🛠️ Sayt, Logo &amp; Muallif Sozlamalari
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
              <option value="informatika">💻 IT &amp; Dasturlash</option>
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
                  <th style={{ width: '130px' }}>Kategoriya</th>
                  <th style={{ width: '90px' }}>Turi</th>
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
                            <span className="badge-tag badge-info">💻 IT &amp; Dasturlash</span>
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
                    const isOnline = onlineIds.includes(u.id);

                    return (
                      <tr key={u.id || idx}>
                        <td style={{ fontWeight: 800 }}>#{rank}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <UserAvatar user={u} size="30px" />
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                              <strong>{u.name}</strong>
                              <span className={`presence-badge ${isOnline ? 'online' : 'offline'}`}>
                                {isOnline ? '🟢 Online' : '⚫ Oflayn'}
                              </span>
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

      {/* SUBTAB 3: SETTINGS (LOGO, CREATOR, PASSWORD) */}
      {activeSubtab === 'settings' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
          
          {/* SECTION 1: SAYT LOGOTIPI & I把它 (CHAQMOQ O'RNIGA) */}
          <div className="card-box" style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '1.8rem' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>⚡</span> Sayt Logotipi &amp; Ikonkasi
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.2rem' }}>
              Yuqoridagi chaqmoq belgisi (⚡) o'rniga istalgan emoji yoki shaxsiy rasmingizni yuklang.
            </p>

            {/* Live Logo Preview */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', marginBottom: '1.2rem', border: '1px solid var(--card-border)' }}>
              <div className="logo-badge" style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {isImageIcon ? (
                  <img src={logoIcon} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                ) : (
                  logoIcon || '⚡'
                )}
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>
                {logoText}
              </span>
              <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Jonli ko'rinish</span>
            </div>

            <form onSubmit={handleSaveSiteConfig}>
              <div className="form-group">
                <label>Logotip Emojisi</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Masalan: ⚡, 🚀, 💻, 🧠, 🎯"
                  value={isImageIcon ? '' : logoIcon}
                  onChange={(e) => setLogoIcon(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Yoki Logotip uchun rasm yuklang (PNG, JPG, SVG)</label>
                <input
                  ref={logoFileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleLogoUpload}
                />
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ width: '100%', justifyContent: 'center', padding: '0.6rem' }}
                  onClick={() => logoFileInputRef.current?.click()}
                >
                  🖼️ Kompyuterdan rasm tanlash
                </button>
                {isImageIcon && (
                  <button
                    type="button"
                    className="btn-sm-danger"
                    style={{ marginTop: '0.4rem', width: '100%' }}
                    onClick={() => setLogoIcon('⚡')}
                  >
                    Rasmni bekor qilib chaqmoqqa (⚡) qaytarish
                  </button>
                )}
              </div>

              <div className="form-group">
                <label>Sayt nomi (Headerdagi matn)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="InfoLogik"
                  value={logoText}
                  onChange={(e) => setLogoText(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                💾 Logotipni saqlash
              </button>
            </form>
          </div>

          {/* SECTION 2: ADMIN PAROLINI O'ZGARTIRISH */}
          <div className="card-box" style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '1.8rem' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>🔐</span> Admin Parolini O'zgartirish
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.2rem' }}>
              Admin panelga kirish uchun maxfiy parolni shu yerda xavfsiz yangilang.
            </p>

            <form onSubmit={handlePasswordSubmit}>
              <div className="form-group">
                <label>Amaldagi admin paroli *</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Hozirgi parolni kiriting..."
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Yangi parol (kamida 4 ta belgi) *</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Yangi parolni kiriting..."
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Yangi parolni tasdiqlang *</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Yangi parolni qayta kiriting..."
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #f59e0b, #ef4444)'
                }}
              >
                🔑 Yangi parolni saqlash
              </button>
            </form>
          </div>

          {/* SECTION 3: MUALLIF / YARATUVCHI MA'LUMOTLARI VA RASMI */}
          <div className="card-box" style={{ gridColumn: '1 / -1', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>👨‍💻</span> Yaratuvchi / Mas'ul Shaxs Ma'lumotlarini Yangilash
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Saytning pastki qismida chiqadigan muallif kartasidagi rasmni, ismni, unvonni va barcha aloqa havolalarini tahrirlang.
            </p>

            <form onSubmit={handleSaveCreatorInfo}>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1.5rem', alignItems: 'start', marginBottom: '1.5rem' }}>
                
                {/* Photo Preview & Upload */}
                <div style={{ textAlign: 'center' }}>
                  <img
                    src={cPhoto}
                    alt="Muallif rasmi"
                    style={{
                      width: '140px',
                      height: '140px',
                      objectFit: 'cover',
                      borderRadius: '16px',
                      border: '2px solid var(--primary)',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
                      display: 'block',
                      marginBottom: '0.6rem'
                    }}
                  />
                  <input
                    ref={creatorFileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleCreatorPhotoUpload}
                  />
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                    onClick={() => creatorFileInputRef.current?.click()}
                  >
                    📷 Rasmni o'zgartirish
                  </button>
                </div>

                {/* Main creator fields */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Muallif Ismi *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Kasbi / Unvoni</label>
                    <input
                      type="text"
                      className="form-control"
                      value={cRole}
                      onChange={(e) => setCRole(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Telefon raqami</label>
                    <input
                      type="text"
                      className="form-control"
                      value={cPhone}
                      onChange={(e) => setCPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Telegram profili (@username)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="@DevelopperMuhammad"
                      value={cTgUser}
                      onChange={(e) => setCTgUser(e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label>Telegram kanali (@kanal)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="@dasturchilar_uchun_foydali"
                      value={cTgChannel}
                      onChange={(e) => setCTgChannel(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Muallif haqida tavsif / Mas'uliyat matni</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={cDesc}
                  onChange={(e) => setCDesc(e.target.value)}
                  placeholder="Loyiha va muallif haqida qisqacha ma'lumot..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ padding: '0.8rem 2.5rem', fontSize: '1rem' }}
              >
                💾 Muallif ma'lumotlarini saqlash
              </button>
            </form>
          </div>

        </div>
      )}
    </div>
  );
}
