import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { playSound } from '../../utils/sound';
import { defaultSiteConfig } from '../../utils/storage';

export default function QuizView({
  questions,
  currentUser,
  isAdmin,
  siteConfig,
  onUpdateSiteConfig,
  onUpdateUserStats,
  onOpenAuth,
  onOpenAddToTopic,
  onOpenEditQuestion,
  onDeleteQuestion,
  onDeleteTopic,
  onShowToast
}) {
  const [gameState, setGameState] = useState('select'); // 'select' | 'playing' | 'results'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDiff, setSelectedDiff] = useState('all');

  // Admin category text editor state
  const [editingCatKey, setEditingCatKey] = useState(null);
  const [catForm, setCatForm] = useState({ icon: '', title: '', desc: '', tag: '' });

  // Active topic modal for admin managing questions inside a topic
  const [activeTopicModal, setActiveTopicModal] = useState(null);

  const categories = {
    ...defaultSiteConfig.categories,
    ...(siteConfig?.categories || {})
  };

  const openCategoryEditor = (e, key) => {
    e.stopPropagation();
    const target = categories[key] || defaultSiteConfig.categories[key];
    setCatForm({
      icon: target.icon || '',
      title: target.title || '',
      desc: target.desc || '',
      tag: target.tag || ''
    });
    setEditingCatKey(key);
  };

  const handleSaveCategory = (e) => {
    e.preventDefault();
    if (!editingCatKey) return;
    if (!catForm.title.trim()) {
      onShowToast("❌ Sarlavhani kiriting!");
      return;
    }
    const updatedConfig = {
      ...(siteConfig || defaultSiteConfig),
      categories: {
        ...categories,
        [editingCatKey]: {
          icon: catForm.icon.trim() || defaultSiteConfig.categories[editingCatKey].icon,
          title: catForm.title.trim(),
          desc: catForm.desc.trim(),
          tag: catForm.tag.trim()
        }
      }
    };
    if (onUpdateSiteConfig) {
      onUpdateSiteConfig(updatedConfig);
    }
    setEditingCatKey(null);
    onShowToast("✅ Bo'lim so'zlari muvaffaqiyatli yangilandi!");
  };

  // Quiz active state
  const [quizList, setQuizList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const timerRef = useRef(null);

  const getPoints = (diff) => {
    switch (diff) {
      case 'oson': return 10;
      case 'orta': return 20;
      case 'qiyin': return 30;
      default: return 15;
    }
  };

  const startQuiz = (cat = selectedCategory, diff = selectedDiff) => {
    if (!currentUser) {
      onOpenAuth('user');
      return;
    }

    let list = questions.filter(q => q.type === 'quiz');
    if (cat !== 'all') list = list.filter(q => q.category === cat);
    if (diff !== 'all') list = list.filter(q => q.difficulty === diff);

    if (list.length === 0) {
      onShowToast("Bu parametrlar bo'yicha savollar topilmadi!");
      return;
    }

    // Savollarni tasodifiy aralashtirish
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    setQuizList(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setIsAnswered(false);
    setSelectedOption(null);
    setTimeLeft(30);
    setGameState('playing');
  };

  const startTopicQuiz = (topicName) => {
    if (!currentUser) {
      onOpenAuth('user');
      return;
    }
    const list = questions.filter(
      q => q.type === 'quiz' && (q.subcategory || 'Umumiy') === topicName
    );
    if (list.length === 0) {
      onShowToast("Ushbu mavzuda hozircha savollar yo'q!");
      return;
    }
    setQuizList([...list]);
    setCurrentIndex(0);
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setIsAnswered(false);
    setSelectedOption(null);
    setTimeLeft(30);
    setGameState('playing');
  };

  // Group quiz questions by topic (subcategory)
  const topicGroupsMap = new Map();
  questions
    .filter(q => q.type === 'quiz')
    .forEach(q => {
      const topicName = (q.subcategory || '').trim() || 'Umumiy';
      if (!topicGroupsMap.has(topicName)) {
        topicGroupsMap.set(topicName, {
          name: topicName,
          category: q.category || 'informatika',
          items: []
        });
      }
      topicGroupsMap.get(topicName).items.push(q);
    });
  const topicGroups = Array.from(topicGroupsMap.values());

  // Timer logic for each question
  useEffect(() => {
    if (gameState !== 'playing' || isAnswered) return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [gameState, currentIndex, isAnswered]);

  const handleTimeOut = () => {
    setIsAnswered(true);
    setWrongCount(prev => prev + 1);
    playSound('wrong');
    onShowToast("⏰ Vaqt tugadi!");
  };

  const handleSelectOption = (index) => {
    if (isAnswered) return;
    clearInterval(timerRef.current);
    setIsAnswered(true);
    setSelectedOption(index);

    const currentQ = quizList[currentIndex];
    const isCorrect = (index === currentQ.correctIndex);

    if (isCorrect) {
      const pts = getPoints(currentQ.difficulty);
      setScore(prev => prev + pts);
      setCorrectCount(prev => prev + 1);
      playSound('correct');
    } else {
      setWrongCount(prev => prev + 1);
      playSound('wrong');
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < quizList.length) {
      setCurrentIndex(prev => prev + 1);
      setIsAnswered(false);
      setSelectedOption(null);
      setTimeLeft(30);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    clearInterval(timerRef.current);
    setGameState('results');
    playSound('finish');
    try {
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
    } catch (e) {}

    // Profil statistikasini yangilash
    if (currentUser) {
      onUpdateUserStats({
        testsCount: (currentUser.testsCount || 0) + 1,
        totalPoints: (currentUser.totalPoints || 0) + score,
        totalCorrect: (currentUser.totalCorrect || 0) + correctCount
      });
    }
  };

  const currentQ = quizList[currentIndex];

  // 1. SELECTOR VIEW
  if (gameState === 'select') {
    const categoryKeys = ['all', 'informatika', 'mantiq'];

    return (
      <div id="home-view">
        <div className="category-selector">
          {categoryKeys.map((key) => {
            const cat = categories[key] || defaultSiteConfig.categories[key];
            const isSelected = selectedCategory === key;
            return (
              <div
                key={key}
                className={`category-card ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedCategory(key)}
              >
                {isAdmin && (
                  <button
                    type="button"
                    className="btn-sm-edit cat-admin-edit-btn"
                    onClick={(e) => openCategoryEditor(e, key)}
                    title="So'zlarni tahrirlash (Admin)"
                  >
                    ✏️ Tahrirlash
                  </button>
                )}
                <div className="category-icon">{cat.icon}</div>
                <div className="category-title">{cat.title}</div>
                <div className="category-desc">{cat.desc}</div>
                <div className="cat-footer">
                  <span>{isSelected ? '✅ Tanlangan' : cat.tag}</span>
                  <span className="cat-btn">{isSelected ? 'Faol' : 'Tanlash ➔'}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ADMIN: KATEGORIYA SO'ZLARINI TAHRIRLASH MODALI */}
        {isAdmin && editingCatKey && (
          <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setEditingCatKey(null); }}>
            <div className="modal-card" style={{ maxWidth: '460px' }}>
              <div className="modal-header">
                <h3>✏️ Bo'lim so'zlarini tahrirlash</h3>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => setEditingCatKey(null)}
                  style={{ width: '34px', height: '34px' }}
                >
                  ✕
                </button>
              </div>
              <form onSubmit={handleSaveCategory}>
                <div className="form-group">
                  <label>Ikonka / Emoji</label>
                  <input
                    type="text"
                    className="form-control"
                    value={catForm.icon}
                    onChange={(e) => setCatForm(prev => ({ ...prev, icon: e.target.value }))}
                    placeholder="🌟"
                  />
                </div>
                <div className="form-group">
                  <label>Sarlavha *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={catForm.title}
                    onChange={(e) => setCatForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Bo'lim nomi"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Tavsif matni</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={catForm.desc}
                    onChange={(e) => setCatForm(prev => ({ ...prev, desc: e.target.value }))}
                    placeholder="Qisqacha izoh..."
                  />
                </div>
                <div className="form-group">
                  <label>Pastki kichik yozuv</label>
                  <input
                    type="text"
                    className="form-control"
                    value={catForm.tag}
                    onChange={(e) => setCatForm(prev => ({ ...prev, tag: e.target.value }))}
                    placeholder="Masalan: Dasturchilar uchun"
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
                  <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                    💾 Saqlash
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setEditingCatKey(null)}
                    style={{ flex: 1, justifyContent: 'center' }}
                  >
                    Bekor qilish
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Qiyinlik darajasi (O'rtada va Katta) */}
        <div className="difficulty-wrap">
          <h3>🎯 Qiyinlik darajasini tanlang:</h3>
          <div className="diff-pills">
            <button
              type="button"
              className={`diff-pill ${selectedDiff === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedDiff('all')}
            >
              🌟 Aralash
            </button>
            <button
              type="button"
              className={`diff-pill ${selectedDiff === 'oson' ? 'active' : ''}`}
              onClick={() => setSelectedDiff('oson')}
            >
              🟢 Oson (+10 ball)
            </button>
            <button
              type="button"
              className={`diff-pill ${selectedDiff === 'orta' ? 'active' : ''}`}
              onClick={() => setSelectedDiff('orta')}
            >
              🟡 O'rta (+20 ball)
            </button>
            <button
              type="button"
              className={`diff-pill ${selectedDiff === 'qiyin' ? 'active' : ''}`}
              onClick={() => setSelectedDiff('qiyin')}
            >
              🔴 Qiyin (+30 ball)
            </button>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={() => startQuiz(selectedCategory, selectedDiff)}
          >
            🚀 Testni Boshlash
          </button>
        </div>

        {/* MAVZU / DARSLAR BO'YICHA SAVOLLAR QATORI */}
        {topicGroups.length > 0 && (
          <section className="topics-section">
            <div className="topics-section-header">
              <div>
                <h3>📚 Mavzular (Darslar) bo'yicha testlar</h3>
                <p>Bitta dars yoki mavzuga oid savollar to'plamini tanlang</p>
              </div>
              {isAdmin && onOpenAddToTopic && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onOpenAddToTopic('', 'informatika')}
                  style={{ padding: '0.6rem 1.15rem', fontSize: '0.9rem' }}
                >
                  ➕ Yangi mavzu / savol qo'shish
                </button>
              )}
            </div>

            <div className="topics-grid">
              {topicGroups.map((group) => (
                <div
                  key={group.name}
                  className="topic-card"
                  onClick={() => startTopicQuiz(group.name)}
                >
                  <div className="topic-card-top">
                    <span className="topic-cat-icon">
                      {group.category === 'mantiq' ? '🧠' : '💻'}
                    </span>
                    <span className="topic-count-pill">
                      {group.items.length} ta savol
                    </span>
                  </div>

                  <div className="topic-card-title">{group.name}</div>

                  <div className="topic-card-actions">
                    <button
                      type="button"
                      className="cat-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        startTopicQuiz(group.name);
                      }}
                    >
                      🚀 Boshlash
                    </button>

                    {isAdmin && (
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button
                          type="button"
                          className="btn-sm-edit"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTopicModal(group.name);
                          }}
                          title="Mavzu ichiga kirib savol qo'shish yoki o'chirish"
                        >
                          📂 Ichiga kirish
                        </button>
                        {onDeleteTopic && (
                          <button
                            type="button"
                            className="btn-sm-danger"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteTopic(group.name);
                            }}
                            title="Mavzuni o'chirish"
                          >
                            🗑️
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ADMIN: MAVZU ICHIDAGI SAVOLLAR MODALI (QO'SHISH / O'CHIRISH) */}
        {isAdmin && activeTopicModal && (
          <div
            className="modal-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveTopicModal(null);
            }}
          >
            <div className="modal-card" style={{ maxWidth: '640px' }}>
              <div className="modal-header">
                <h3>📂 Mavzu: {activeTopicModal}</h3>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => setActiveTopicModal(null)}
                  style={{ width: '34px', height: '34px' }}
                >
                  ✕
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Ushbu mavzudagi savollar ro'yxati
                </span>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {onOpenAddToTopic && (
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        const sample = questions.find(q => (q.subcategory || 'Umumiy') === activeTopicModal);
                        onOpenAddToTopic(activeTopicModal, sample?.category || 'informatika');
                      }}
                      style={{ padding: '0.55rem 1rem', fontSize: '0.88rem' }}
                    >
                      ➕ Shu mavzuga savol qo'shish
                    </button>
                  )}
                  {onDeleteTopic && (
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => {
                        const topicToDelete = activeTopicModal;
                        onDeleteTopic(topicToDelete);
                        setActiveTopicModal(null);
                      }}
                      style={{ padding: '0.55rem 1rem', fontSize: '0.88rem' }}
                    >
                      🗑️ Mavzuni o'chirish
                    </button>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '55vh', overflowY: 'auto' }}>
                {questions
                  .filter(q => q.type === 'quiz' && ((q.subcategory || '').trim() || 'Umumiy') === activeTopicModal)
                  .map((q, idx) => (
                    <div
                      key={q.id}
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        padding: '0.9rem 1rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem'
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                          {idx + 1}. {q.question}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          To'g'ri javob: <strong>{q.options?.[q.correctIndex]}</strong>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.45rem' }}>
                        {onOpenEditQuestion && (
                          <button
                            type="button"
                            className="btn-sm-edit"
                            onClick={() => onOpenEditQuestion(q)}
                            title="Tahrirlash"
                          >
                            ✏️
                          </button>
                        )}
                        {onDeleteQuestion && (
                          <button
                            type="button"
                            className="btn-sm-danger"
                            onClick={() => onDeleteQuestion(q.id)}
                            title="O'chirish"
                          >
                            🗑️
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                {questions.filter(q => q.type === 'quiz' && ((q.subcategory || '').trim() || 'Umumiy') === activeTopicModal).length === 0 && (
                  <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1.5rem 0' }}>
                    Bu mavzuda hozircha savollar qolmadi.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. PLAYING VIEW
  if (gameState === 'playing' && currentQ) {
    const letters = ['A', 'B', 'C', 'D'];
    const timerPct = (timeLeft / 30) * 100;
    const pts = getPoints(currentQ.difficulty);

    return (
      <div className="quiz-panel">
        <div className="quiz-topbar">
          <div>
            <span className="quiz-badge">
              {currentQ.category === 'informatika' ? '💻 IT & Dasturlash' : '🧠 Mantiq'}
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '0.6rem' }}>
              {currentQ.subcategory} • <strong style={{ color: 'var(--primary)' }}>+{pts} ball</strong>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span className="quiz-q-count">
              {currentIndex + 1} / {quizList.length}
            </span>
            <div className={`quiz-timer ${timeLeft <= 5 ? 'danger' : ''}`}>
              ⏱️ {timeLeft}s
            </div>
          </div>
        </div>

        {/* Timer progress bar */}
        <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', margin: '0.75rem 0 1.5rem', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${timerPct}%`,
              background: timeLeft <= 5 ? 'var(--error)' : 'var(--primary)',
              transition: 'width 1s linear, background 0.3s'
            }}
          />
        </div>

        <div className="quiz-question-box">
          <h2 className="quiz-question-text">{currentQ.question}</h2>
        </div>

        <div className="quiz-options-grid">
          {currentQ.options.map((option, idx) => {
            let extraClass = '';
            if (isAnswered) {
              if (idx === currentQ.correctIndex) {
                extraClass = 'correct';
              } else if (idx === selectedOption) {
                extraClass = 'wrong';
              }
            }

            return (
              <button
                key={idx}
                className={`quiz-option-btn ${extraClass}`}
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
              >
                <span className="quiz-opt-letter">{letters[idx]}</span>
                <span className="quiz-opt-text">{option}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation box */}
        {isAnswered && (
          <div className="quiz-explanation-box">
            <div style={{ fontWeight: 800, marginBottom: '0.3rem', color: selectedOption === currentQ.correctIndex ? 'var(--success)' : 'var(--error)' }}>
              {selectedOption === currentQ.correctIndex ? "✅ To'g'ri javob!" : "❌ Noto'g'ri!"}
            </div>
            <p>{currentQ.explanation}</p>
          </div>
        )}

        <div className="quiz-footer-actions">
          <button
            className="btn-secondary"
            onClick={() => {
              if (confirm("Haqiqatan ham testni to'xtatmoqchimisiz?")) {
                clearInterval(timerRef.current);
                setGameState('select');
              }
            }}
          >
            ✕ Chiqish
          </button>

          {isAnswered && (
            <button
              className="btn-primary"
              onClick={handleNext}
              style={{ padding: '0.75rem 1.8rem' }}
            >
              {currentIndex + 1 < quizList.length ? 'Keyingisi ➔' : 'Natijalarni ko\'rish ➔'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // 3. RESULTS VIEW
  if (gameState === 'results') {
    const totalQ = quizList.length;
    const accuracy = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

    return (
      <div className="quiz-panel" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
        <div style={{ fontSize: '4.5rem', marginBottom: '1rem', animation: 'bounce 1s' }}>
          {accuracy >= 80 ? '🏆' : (accuracy >= 50 ? '🎉' : '📚')}
        </div>

        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>
          {accuracy >= 80 ? 'Ajoyib natija!' : (accuracy >= 50 ? 'Yaxshi urinish!' : 'Mashq qilishda davom eting!')}
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Siz testni muvaffaqiyatli yakunladingiz va profilingizga ballar qo'shildi!
        </p>

        <div className="results-stats">
          <div className="result-stat-box">
            <div className="result-stat-num" style={{ color: 'var(--primary)' }}>+{score}</div>
            <div className="result-stat-label">To'plangan ball</div>
          </div>
          <div className="result-stat-box">
            <div className="result-stat-num" style={{ color: 'var(--success)' }}>{correctCount}</div>
            <div className="result-stat-label">To'g'ri javoblar</div>
          </div>
          <div className="result-stat-box">
            <div className="result-stat-num" style={{ color: 'var(--error)' }}>{wrongCount}</div>
            <div className="result-stat-label">Noto'g'ri javoblar</div>
          </div>
          <div className="result-stat-box">
            <div className="result-stat-num" style={{ color: 'var(--secondary)' }}>{accuracy}%</div>
            <div className="result-stat-label">Aniqlik foizi</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.5rem', flexWrap: 'wrap' }}>
          <button
            className="btn-primary"
            onClick={() => startQuiz(selectedCategory, selectedDiff)}
            style={{ padding: '0.8rem 2rem' }}
          >
            🔄 Qaytadan boshlash
          </button>
          <button
            className="btn-secondary"
            onClick={() => setGameState('select')}
            style={{ padding: '0.8rem 2rem' }}
          >
            🏠 Bosh sahifaga
          </button>
        </div>
      </div>
    );
  }

  return null;
}
