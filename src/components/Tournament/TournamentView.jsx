import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { playSound } from '../../utils/sound';
import { getTournamentScores, saveTournamentScore } from '../../utils/storage';
import UserAvatar from '../UserAvatar';

const TOTAL_TIME = 180; // 3 daqiqa (180 soniya)
const CIRCUMFERENCE = 2 * Math.PI * 30; // ~188.5

export default function TournamentView({
  questions,
  currentUser,
  allUsers,
  onUpdateUserStats,
  onOpenAuth,
  onShowToast
}) {
  const [viewState, setViewState] = useState('intro'); // 'intro' | 'quiz' | 'results'
  const [selectedDiff, setSelectedDiff] = useState('all');
  const [tournamentScores, setTournamentScores] = useState([]);

  // Active tournament game state
  const [tQuestions, setTQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [streakPopupText, setStreakPopupText] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [userRank, setUserRank] = useState(1);

  const timerRef = useRef(null);
  const qStartTimeRef = useRef(Date.now());

  useEffect(() => {
    setTournamentScores(getTournamentScores());
  }, []);

  const getPoints = (diff) => {
    switch (diff) {
      case 'oson': return 10;
      case 'orta': return 20;
      case 'qiyin': return 30;
      default: return 15;
    }
  };

  const getStreakMultiplier = (currentStreak) => {
    if (currentStreak >= 7) return 2.5;
    if (currentStreak >= 5) return 2.0;
    if (currentStreak >= 3) return 1.5;
    return 1.0;
  };

  const startTournament = () => {
    if (!currentUser) {
      onOpenAuth('user');
      return;
    }

    let list = questions.filter(q => q.type === 'quiz');
    if (selectedDiff !== 'all') {
      list = list.filter(q => q.difficulty === selectedDiff);
    }
    if (list.length === 0) list = questions.filter(q => q.type === 'quiz');

    // Savollarni aralashtirish
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    setTQuestions(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setMaxStreak(0);
    setTimeLeft(TOTAL_TIME);
    setIsAnswered(false);
    setSelectedOption(null);
    setShowPopup(false);
    setIsNewRecord(false);
    qStartTimeRef.current = Date.now();
    setViewState('quiz');
  };

  // 3-minute tournament timer
  useEffect(() => {
    if (viewState !== 'quiz') return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          endTournament();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [viewState]);

  const showStreakPopup = (text) => {
    setStreakPopupText(text);
    setShowPopup(true);
    playSound('streak');
    setTimeout(() => setShowPopup(false), 2000);
  };

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOption(idx);

    const q = tQuestions[currentIndex];
    const isCorrect = (idx === q.correctIndex);
    const timeSpent = (Date.now() - qStartTimeRef.current) / 1000;

    if (isCorrect) {
      const basePts = getPoints(q.difficulty);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);

      const multiplier = getStreakMultiplier(newStreak);
      let earned = Math.round(basePts * multiplier);

      // 10 soniyada javob berilsa +50% tezlik bonusi
      if (timeSpent <= 10) {
        earned = Math.round(earned * 1.5);
      }

      setScore(prev => prev + earned);
      setCorrectCount(prev => prev + 1);
      playSound('correct');

      if (newStreak === 3) showStreakPopup("🔥 3x STREAK! Ballar x1.5!");
      else if (newStreak === 5) showStreakPopup("⚡ 5x AQL BO'RONI! Ballar x2.0!");
      else if (newStreak === 7) showStreakPopup("🌟 7x TO'XTATIB BO'LMAYDI! Ballar x2.5!");
    } else {
      setStreak(0);
      playSound('wrong');
    }

    // 0.8 soniyadan keyin avtomatik keyingi savolga o'tish
    setTimeout(() => {
      loadNextQuestion();
    }, 850);
  };

  const loadNextQuestion = () => {
    setIsAnswered(false);
    setSelectedOption(null);
    qStartTimeRef.current = Date.now();

    if (currentIndex + 1 < tQuestions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Savollar tugasa, qayta aralashtiramiz
      const reshuffled = [...tQuestions].sort(() => Math.random() - 0.5);
      setTQuestions(reshuffled);
      setCurrentIndex(0);
    }
  };

  const endTournament = () => {
    clearInterval(timerRef.current);
    setViewState('results');
    playSound('finish');

    try {
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.5 } });
    } catch (e) {}

    // Score persistence
    if (currentUser) {
      const prevScores = getTournamentScores();
      const myPrev = prevScores.find(s => s.userId === currentUser.id);
      const isNew = !myPrev || score > myPrev.score;
      setIsNewRecord(isNew);

      const updatedScores = saveTournamentScore({
        userId: currentUser.id,
        name: currentUser.name,
        score,
        correctCount,
        maxStreak,
        date: new Date().toISOString()
      });
      setTournamentScores(updatedScores);

      const myRank = updatedScores.findIndex(s => s.userId === currentUser.id) + 1;
      setUserRank(myRank > 0 ? myRank : 1);

      // Umumiy profil ballariga ham qo'shish
      onUpdateUserStats({
        testsCount: (currentUser.testsCount || 0) + 1,
        totalPoints: (currentUser.totalPoints || 0) + score,
        totalCorrect: (currentUser.totalCorrect || 0) + correctCount
      });
    }
  };

  // 1. INTRO VIEW
  if (viewState === 'intro') {
    const medals = ['🥇', '🥈', '🥉'];

    return (
      <div id="section-tournament">
        <div className="tournament-hero">
          <div className="tournament-hero-icon">⚡</div>
          <h2 className="tournament-hero-title">Musobaqa / Turnir Rejimi</h2>
          <p className="tournament-hero-desc">
            3 daqiqa ichida maksimal savollarga to'g'ri javob bering!
            Ketma-ket to'g'ri javoblar ko'paytiruvchi ballar (x1.5, x2, x2.5) beradi.
          </p>

          <div className="tournament-rules">
            <div className="trule-card">
              <div className="trule-icon">⏱️</div>
              <div className="trule-title">3 Daqiqa</div>
              <div className="trule-desc">Tezlik va chidamlilik</div>
            </div>
            <div className="trule-card">
              <div className="trule-icon">🔥</div>
              <div className="trule-title">Streak Bonusi</div>
              <div className="trule-desc">x1.5, x2.0, x2.5 ballar</div>
            </div>
            <div className="trule-card">
              <div className="trule-icon">⚡</div>
              <div className="trule-title">Tez javob</div>
              <div className="trule-desc">10 soniyada +50% bonus</div>
            </div>
            <div className="trule-card">
              <div className="trule-icon">🏆</div>
              <div className="trule-title">Top 10</div>
              <div className="trule-desc">Musobaqa reytingi</div>
            </div>
          </div>

          <div className="tournament-difficulty-select">
            <h4>Qiyinlik darajasi:</h4>
            <div className="tdiff-buttons">
              <button
                className={`tdiff-btn ${selectedDiff === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedDiff('all')}
              >
                🌟 Aralash
              </button>
              <button
                className={`tdiff-btn ${selectedDiff === 'oson' ? 'active' : ''}`}
                onClick={() => setSelectedDiff('oson')}
              >
                🟢 Oson
              </button>
              <button
                className={`tdiff-btn ${selectedDiff === 'orta' ? 'active' : ''}`}
                onClick={() => setSelectedDiff('orta')}
              >
                🟡 O'rta
              </button>
              <button
                className={`tdiff-btn ${selectedDiff === 'qiyin' ? 'active' : ''}`}
                onClick={() => setSelectedDiff('qiyin')}
              >
                🔴 Qiyin
              </button>
            </div>
          </div>

          <button
            className="btn-primary tournament-start-btn"
            onClick={startTournament}
          >
            ⚡ Musobaqani Boshlash!
          </button>

          {/* Tournament Leaderboard */}
          <div className="t-leaderboard-section">
            <h3>🏆 Musobaqa Reytingi (Top 10)</h3>
            <div className="t-lb-table">
              {tournamentScores.length === 0 ? (
                <div className="t-lb-empty">
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🏆</div>
                  <p>Hali hech kim musobaqada qatnashmagan.</p>
                  <p style={{ color: 'var(--text-muted)' }}>Birinchi bo'ling!</p>
                </div>
              ) : (
                tournamentScores.slice(0, 10).map((s, idx) => {
                  const isMe = currentUser && s.userId === currentUser.id;
                  const userObj = allUsers.find(u => u.id === s.userId) || { name: s.name };

                  return (
                    <div key={idx} className={`t-lb-row ${isMe ? 't-lb-row-me' : ''}`}>
                      <div className="t-lb-rank">{medals[idx] || `#${idx + 1}`}</div>
                      <div className="t-lb-name">
                        <UserAvatar user={userObj} size="32px" />
                        <span>
                          {s.name} {isMe ? <span style={{ color: 'var(--primary)', fontSize: '0.75rem' }}>(Siz)</span> : ''}
                        </span>
                      </div>
                      <div className="t-lb-score">{s.score} ball</div>
                      <div className="t-lb-streak">🔥 {s.maxStreak}</div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. QUIZ VIEW
  if (viewState === 'quiz') {
    const currentQ = tQuestions[currentIndex];
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeFormatted = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    const strokeOffset = CIRCUMFERENCE * (1 - timeLeft / TOTAL_TIME);
    const strokeColor = timeLeft <= 20 ? 'var(--error)' : (timeLeft <= 60 ? 'var(--warning)' : 'var(--accent)');
    const multiplier = getStreakMultiplier(streak);
    const letters = ['A', 'B', 'C', 'D'];

    return (
      <div id="section-tournament">
        <div className="tournament-topbar">
          <div className="t-info-left">
            <span className="quiz-badge">⚡ Musobaqa</span>
            <span className="t-question-num">{currentIndex + 1} - savol</span>
          </div>

          <div className="t-timer-wrap">
            <div className="t-timer-ring">
              <svg width="70" height="70" viewBox="0 0 70 70">
                <circle cx="35" cy="35" r="30" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5"/>
                <circle
                  cx="35"
                  cy="35"
                  r="30"
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="5"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={strokeOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 35 35)"
                  style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s' }}
                />
              </svg>
              <div className="t-timer-text" style={{ color: strokeColor }}>
                {timeFormatted}
              </div>
            </div>
          </div>

          <div className="t-info-right">
            <div className="t-score-display">
              <span className="t-score-label">Ball:</span>
              <span className="t-score-val">{score}</span>
            </div>
            <div
              className="t-streak-display"
              style={{
                color: multiplier > 1.5 ? '#f59e0b' : (multiplier > 1 ? '#06b6d4' : '#64748b'),
                opacity: streak >= 2 ? 1 : 0.6
              }}
            >
              🔥 Streak: {streak} (x{multiplier})
            </div>
          </div>
        </div>

        {/* Streak Popup notification */}
        {showPopup && (
          <div className="t-streak-popup t-popup-animate">
            {streakPopupText}
          </div>
        )}

        {currentQ && (
          <div className="quiz-panel" style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="t-pts-badge">
                {currentQ.category === 'informatika' ? '💻 IT & Dasturlash' : '🧠 Mantiq'} • {currentQ.difficulty.toUpperCase()}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                ⚡ 10 soniyada javob bersangiz +50% bonus!
              </span>
            </div>

            <div className="quiz-question-box">
              <h2 className="quiz-question-text">{currentQ.question}</h2>
            </div>

            <div className="quiz-options-grid">
              {currentQ.options.map((opt, idx) => {
                let extraClass = '';
                if (isAnswered) {
                  if (idx === currentQ.correctIndex) extraClass = 'correct';
                  else if (idx === selectedOption) extraClass = 'wrong';
                }

                return (
                  <button
                    key={idx}
                    className={`quiz-option-btn ${extraClass}`}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                  >
                    <span className="quiz-opt-letter">{letters[idx]}</span>
                    <span className="quiz-opt-text">{opt}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '1.5rem' }}>
              <button
                className="btn-secondary"
                onClick={() => {
                  if (confirm("Musobaqani yakunlamoqchimisiz?")) endTournament();
                }}
              >
                ✕ Chiqish va Natijalarni Saqlash
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 3. RESULTS VIEW
  if (viewState === 'results') {
    const medalsMap = { 1: '🥇', 2: '🥈', 3: '🥉' };
    const medalIcon = medalsMap[userRank] || (userRank <= 10 ? '🎖️' : '⚡');

    return (
      <div id="section-tournament">
        <div className="t-results-card">
          <div className="t-medal-wrap">{medalIcon}</div>
          <h2 className="t-results-title">Musobaqa Yakunlandi!</h2>
          <p className="t-results-subtitle">Ajoyib bellashuv! Sizning turnir natijangiz:</p>

          <div className="t-results-grid">
            <div className="t-res-stat">
              <div className="t-res-num" style={{ color: 'var(--primary)' }}>{score}</div>
              <div className="t-res-label">Umumiy ball</div>
            </div>
            <div className="t-res-stat">
              <div className="t-res-num" style={{ color: 'var(--success)' }}>{correctCount} ta</div>
              <div className="t-res-label">To'g'ri javob</div>
            </div>
            <div className="t-res-stat">
              <div className="t-res-num" style={{ color: '#f59e0b' }}>🔥 {maxStreak}</div>
              <div className="t-res-label">Maksimal streak</div>
            </div>
            <div className="t-res-stat">
              <div className="t-res-num">#{userRank}</div>
              <div className="t-res-label">Reytingdagi o'rin</div>
            </div>
          </div>

          {isNewRecord && (
            <div className="t-new-record-banner">
              🎉 Yangi shaxsiy rekord!
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={startTournament}>
              ⚡ Qaytadan
            </button>
            <button className="btn-secondary" onClick={() => setViewState('intro')}>
              🏠 Bosh sahifaga
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
