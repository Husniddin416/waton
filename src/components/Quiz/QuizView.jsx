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
  onShowToast
}) {
  const [gameState, setGameState] = useState('select'); // 'select' | 'playing' | 'results'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDiff, setSelectedDiff] = useState('all');

  // Admin category text editor state
  const [editingCatKey, setEditingCatKey] = useState(null);
  const [catForm, setCatForm] = useState({ icon: '', title: '', desc: '', tag: '' });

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
