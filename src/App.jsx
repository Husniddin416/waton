import React, { useState, useEffect } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import TabsNav from './components/TabsNav';
import QuizView from './components/Quiz/QuizView';
import RiddlesView from './components/Riddles/RiddlesView';
import TournamentView from './components/Tournament/TournamentView';
import LeaderboardView from './components/Leaderboard/LeaderboardView';
import ChatView from './components/Chat/ChatView';
import AdminView from './components/Admin/AdminView';
import CreatorCard from './components/Creator/CreatorCard';
import Footer from './components/Footer';

// Modals
import AuthModal from './components/Modals/AuthModal';
import ProfileModal from './components/Modals/ProfileModal';
import QuestionModal from './components/Modals/QuestionModal';

// Storage utilities
import {
  getStoredTheme,
  setStoredTheme,
  getCurrentUser,
  setCurrentUser,
  getAllUsers,
  saveAllUsers,
  isAdminLoggedIn,
  setAdminAuth,
  getAllQuestions,
  saveAllQuestions,
  getCreatorInfo,
  saveCreatorInfo,
  getSiteConfig,
  saveSiteConfig,
  DB_STORAGE_KEY,
  fetchServerState,
  syncUserToServer,
  deleteUserFromServer,
  syncQuestionsToServer,
  syncConfigToServer
} from './utils/storage';

export default function App() {
  const [theme, setTheme] = useState(getStoredTheme);
  const [currentUser, setCurrentUserState] = useState(getCurrentUser);
  const [allUsers, setAllUsers] = useState(getAllUsers);
  const [isAdmin, setIsAdmin] = useState(isAdminLoggedIn);
  const [questions, setQuestions] = useState(getAllQuestions);
  const [activeTab, setActiveTab] = useState('home');

  // Dynamic Site & Creator info
  const [siteConfig, setSiteConfig] = useState(getSiteConfig);
  const [creatorInfo, setCreatorInfo] = useState(getCreatorInfo);

  // Modals state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('user');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [defaultTopicForModal, setDefaultTopicForModal] = useState(null);

  // Background-only cosmic viewer mode
  const [bgOnlyMode, setBgOnlyMode] = useState(false);

  // Presence & Chat state
  const [onlineIds, setOnlineIds] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatLocked, setChatLocked] = useState(false);

  // PWA install prompt
  const [installPromptEvent, setInstallPromptEvent] = useState(null);

  // Toast notification
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Apply theme to HTML tag & expand Telegram WebApp if opened inside Telegram
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    setStoredTheme(theme);
  }, [theme]);

  useEffect(() => {
    try {
      const tg = window.Telegram?.WebApp;
      if (tg) {
        tg.ready();
        tg.expand();
      }
    } catch (e) {}
  }, []);

  // Sync shared data (users, questions, siteConfig, creatorInfo) with server
  useEffect(() => {
    let active = true;

    const pullState = async () => {
      const state = await fetchServerState();
      if (!active || !state) return;

      if (Array.isArray(state.users)) {
        const cleaned = state.users.filter(
          u => u && typeof u === 'object' && !(typeof u.id === 'string' && u.id.startsWith('usr_demo_'))
        );

        const localCurrent = getCurrentUser();
        if (localCurrent && localCurrent.id) {
          const cleanLocalPhone = String(localCurrent.phone || '').replace(/[\s\-\(\)]/g, '');
          const srvIdx = cleaned.findIndex(
            u => u.id === localCurrent.id || (cleanLocalPhone && String(u.phone || '').replace(/[\s\-\(\)]/g, '') === cleanLocalPhone)
          );

          if (srvIdx !== -1) {
            const srvUser = cleaned[srvIdx];
            const merged = {
              ...srvUser,
              ...localCurrent,
              totalPoints: Math.max(srvUser.totalPoints || 0, localCurrent.totalPoints || 0),
              testsCount: Math.max(srvUser.testsCount || 0, localCurrent.testsCount || 0),
              totalCorrect: Math.max(srvUser.totalCorrect || 0, localCurrent.totalCorrect || 0),
              bestScore: Math.max(srvUser.bestScore || 0, localCurrent.bestScore || 0),
              avatarBase64: localCurrent.avatarBase64 || srvUser.avatarBase64 || null
            };
            cleaned[srvIdx] = merged;
            setCurrentUser(merged);
            setCurrentUserState(merged);
            if (
              (localCurrent.totalPoints || 0) > (srvUser.totalPoints || 0) ||
              (localCurrent.testsCount || 0) > (srvUser.testsCount || 0)
            ) {
              syncUserToServer(merged);
            }
          } else {
            // Foydalanuvchi tizimga kirgan bo'lsa (hatto 0 ball bo'lsa ham), server ro'yxatiga qo'shish
            cleaned.push(localCurrent);
            syncUserToServer(localCurrent);
          }

          if (cleaned.length === 0) {
            const localUsers = getAllUsers().filter(
              u => u && typeof u === 'object' && !(typeof u.id === 'string' && u.id.startsWith('usr_demo_'))
            );
            for (const u of localUsers) {
              if (!cleaned.some(c => c.id === u.id)) {
                cleaned.push(u);
                syncUserToServer(u);
              }
            }
          }
        } else if (cleaned.length === 0) {
          const localUsers = getAllUsers().filter(
            u => u && typeof u === 'object' && !(typeof u.id === 'string' && u.id.startsWith('usr_demo_'))
          );
          for (const u of localUsers) {
            cleaned.push(u);
            syncUserToServer(u);
          }
        }

        saveAllUsers(cleaned);
        setAllUsers(cleaned);
      }

      if (Array.isArray(state.questions)) {
        saveAllQuestions(state.questions);
        setQuestions(state.questions);
      } else {
        syncQuestionsToServer(getAllQuestions());
      }

      if (state.siteConfig && typeof state.siteConfig === 'object') {
        saveSiteConfig(state.siteConfig);
        setSiteConfig(state.siteConfig);
      } else {
        syncConfigToServer({ siteConfig: getSiteConfig() });
      }

      if (state.creatorInfo && typeof state.creatorInfo === 'object') {
        saveCreatorInfo(state.creatorInfo);
        setCreatorInfo(state.creatorInfo);
      } else {
        syncConfigToServer({ creatorInfo: getCreatorInfo() });
      }

      if (Array.isArray(state.onlineIds)) setOnlineIds(state.onlineIds);
      if (Array.isArray(state.chatMessages)) setChatMessages(state.chatMessages);
      if (typeof state.chatLocked === 'boolean') setChatLocked(state.chatLocked);
    };

    pullState();
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        pullState();
      }
    }, 8000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  // Online presence heartbeat for logged-in user
  useEffect(() => {
    if (!currentUser?.id) return;

    const sendPing = async () => {
      try {
        const resp = await fetch('/api/presence/ping', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: currentUser.id })
        });
        const data = await resp.json();
        if (data?.ok && Array.isArray(data.onlineIds)) {
          setOnlineIds(data.onlineIds);
        }
      } catch (e) {}
    };

    sendPing();
    const hb = setInterval(() => {
      if (document.visibilityState === 'visible') {
        sendPing();
      }
    }, 15000);

    const handleUnload = () => {
      try {
        navigator.sendBeacon(
          '/api/presence/offline',
          new Blob([JSON.stringify({ userId: currentUser.id })], { type: 'application/json' })
        );
      } catch (e) {}
    };
    window.addEventListener('beforeunload', handleUnload);

    return () => {
      clearInterval(hb);
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, [currentUser?.id]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Enforce auth on first visit
  useEffect(() => {
    if (!currentUser && !isAdmin) {
      setIsAuthOpen(true);
    }
  }, [currentUser, isAdmin]);

  const handleSelectTab = (tabId) => {
    if (tabId === 'admin') {
      if (!isAdmin) {
        setAuthMode('admin');
        setIsAuthOpen(true);
        return;
      }
    } else if (tabId === 'tournament' || tabId === 'home') {
      if (!currentUser && !isAdmin) {
        setAuthMode('user');
        setIsAuthOpen(true);
        return;
      }
    }
    setActiveTab(tabId);
  };

  const handleOpenAuth = (mode = 'user') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleUserLogin = (user, adminStatus) => {
    setCurrentUser(user);
    setCurrentUserState(user);
    setIsAdmin(adminStatus);
    setAllUsers(getAllUsers());
    syncUserToServer(user).then((srvUsers) => {
      if (srvUsers) {
        saveAllUsers(srvUsers);
        setAllUsers(srvUsers);
      }
    });
    if (adminStatus) {
      setActiveTab('admin');
    }
  };

  const handleUpdateAvatar = (base64) => {
    if (!currentUser) return;
    const updated = { ...currentUser, avatarBase64: base64 };
    setCurrentUser(updated);
    setCurrentUserState(updated);
    setAllUsers(getAllUsers());
    syncUserToServer(updated);
  };

  const handleUpdateProfile = (updatedData) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedData };
    setCurrentUser(updated);
    setCurrentUserState(updated);
    setAllUsers(getAllUsers());
    syncUserToServer(updated);
  };

  const handleUpdateUserStats = (stats) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...stats };
    setCurrentUser(updated);
    setCurrentUserState(updated);
    setAllUsers(getAllUsers());
    syncUserToServer(updated);
  };

  const handleLogout = () => {
    if (!confirm("Haqiqatan ham hisobingizdan chiqmoqchimisiz?")) return;
    setCurrentUser(null);
    setCurrentUserState(null);
    setAdminAuth(false);
    setIsAdmin(false);
    setIsProfileOpen(false);
    setActiveTab('home');
    showToast("Hisobdan chiqildi.");
    setIsAuthOpen(true);
  };

  const handleLogoutAdmin = () => {
    if (!confirm("Admin paneldan chiqmoqchimisiz?")) return;
    setAdminAuth(false);
    setIsAdmin(false);
    setActiveTab('home');
    showToast("Admin paneldan chiqildi.");
  };

  const handleAdminLoginFromProfile = () => {
    setAdminAuth(true);
    setIsAdmin(true);
    if (currentUser) {
      const updated = { ...currentUser, isAdmin: true };
      setCurrentUser(updated);
      setCurrentUserState(updated);
      setAllUsers(getAllUsers());
      syncUserToServer(updated);
    }
    setIsProfileOpen(false);
    setActiveTab('admin');
    showToast("👑 Admin paneli ochildi!");
  };

  const handleDeleteUser = (userId) => {
    const target = allUsers.find(u => u.id === userId);
    if (!target) return;
    if (!confirm(`Haqiqatan ham "${target.name}" foydalanuvchisini o'chirmoqchimisiz?`)) return;

    const updated = allUsers.filter(u => u.id !== userId);
    saveAllUsers(updated);
    setAllUsers(updated);
    deleteUserFromServer(userId);

    if (currentUser && currentUser.id === userId) {
      setCurrentUser(null);
      setCurrentUserState(null);
    }
    showToast("Foydalanuvchi o'chirildi!");
  };

  const handleOpenAddModal = () => {
    setEditingQuestion(null);
    setDefaultTopicForModal(null);
    setIsQuestionModalOpen(true);
  };

  const handleOpenAddToTopic = (topicName, category = 'informatika') => {
    setEditingQuestion(null);
    setDefaultTopicForModal({ topic: topicName, category });
    setIsQuestionModalOpen(true);
  };

  const handleOpenEditModal = (q) => {
    setEditingQuestion(q);
    setDefaultTopicForModal(null);
    setIsQuestionModalOpen(true);
  };

  const handleSaveQuestion = (qObj) => {
    let updated;
    const exists = questions.some(q => q.id === qObj.id);
    if (exists) {
      updated = questions.map(q => (q.id === qObj.id ? qObj : q));
      showToast("Savol muvaffaqiyatli yangilandi!");
    } else {
      updated = [qObj, ...questions];
      showToast("Yangi savol muvaffaqiyatli qo'shildi!");
    }
    saveAllQuestions(updated);
    setQuestions(updated);
    syncQuestionsToServer(updated);
  };

  const handleDeleteQuestion = (id) => {
    const target = questions.find(q => q.id === id);
    if (!target) return;
    if (!confirm(`Haqiqatan ham "${target.question.substring(0, 35)}..." savolini o'chirmoqchimisiz?`)) return;

    const updated = questions.filter(q => q.id !== id);
    saveAllQuestions(updated);
    setQuestions(updated);
    syncQuestionsToServer(updated);
    showToast("Savol o'chirildi!");
  };

  const handleDeleteTopic = (topicName) => {
    if (!confirm(`Haqiqatan ham "${topicName}" mavzusini va undagi barcha test savollarini o'chirmoqchimisiz?`)) return;

    const updated = questions.filter(
      q => !(q.type === 'quiz' && ((q.subcategory || '').trim() || 'Umumiy') === topicName)
    );
    saveAllQuestions(updated);
    setQuestions(updated);
    syncQuestionsToServer(updated);
    showToast(`"${topicName}" mavzusi o'chirildi!`);
  };

  const handleResetQuestions = () => {
    if (!confirm("Barcha savollarni dastlabki holatga qaytarishni xohlaysizmi?")) return;
    localStorage.removeItem(DB_STORAGE_KEY);
    const defaults = getAllQuestions();
    setQuestions(defaults);
    syncQuestionsToServer(defaults);
    showToast("Savollar bazasi dastlabki holatga qaytarildi!");
  };

  const handleExportQuestions = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(questions, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `infologik_savollar_${Date.now()}.json`);
    dlAnchorElem.click();
    showToast("Barcha savollar JSON fayl sifatida yuklab olindi!");
  };

  const handleScrollToAuthor = () => {
    const el = document.getElementById('section-creator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const card = el.querySelector('.creator-card');
      if (card) {
        card.style.borderColor = 'var(--primary)';
        card.style.boxShadow = '0 0 45px rgba(99, 102, 241, 0.6)';
        setTimeout(() => {
          card.style.borderColor = '';
          card.style.boxShadow = '';
        }, 1800);
      }
    }
  };

  const handleUpdateSiteConfig = (newConfig) => {
    saveSiteConfig(newConfig);
    setSiteConfig(newConfig);
    syncConfigToServer({ siteConfig: newConfig });
  };

  const handleUpdateCreatorInfo = (newInfo) => {
    saveCreatorInfo(newInfo);
    setCreatorInfo(newInfo);
    syncConfigToServer({ creatorInfo: newInfo });
  };

  useEffect(() => {
    if (!bgOnlyMode) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setBgOnlyMode(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bgOnlyMode]);

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };
    const handleInstalled = () => {
      setInstallPromptEvent(null);
      showToast('📲 InfoLogik ilovasi muvaffaqiyatli o‘rnatildi!');
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstallPwa = async () => {
    if (!installPromptEvent) return;
    installPromptEvent.prompt();
    const { outcome } = await installPromptEvent.userChoice;
    if (outcome === 'accepted') {
      setInstallPromptEvent(null);
    }
  };

  const infoCount = questions.filter(q => q.category === 'informatika').length;
  const logicCount = questions.filter(q => q.category === 'mantiq').length;
  const playedCount = currentUser ? (currentUser.testsCount || 0) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <AnimatedBackground />

      {/* Chekka burchakdagi faqat orqa fonni ko'rish tugmasi */}
      <button
        type="button"
        className={`bg-only-toggle-btn ${bgOnlyMode ? 'active' : ''}`}
        onClick={() => setBgOnlyMode(prev => !prev)}
        title={bgOnlyMode ? "Saytga qaytish (ESC)" : "Oldindagi hamma narsani yashirib faqat koinot fonini ko'rish"}
      >
        {bgOnlyMode ? '🔙 Saytga qaytish' : '🌌 Fonni ko\'rish'}
      </button>

      {!bgOnlyMode && (
        <>
          {/* Toast Notification */}
      {toastMessage && (
        <div className="toast">
          {toastMessage}
        </div>
      )}

      {/* HEADER */}
      <Header
        currentUser={currentUser}
        isAdmin={isAdmin}
        theme={theme}
        siteConfig={siteConfig}
        canInstallPwa={Boolean(installPromptEvent)}
        onInstallPwa={handleInstallPwa}
        onToggleTheme={toggleTheme}
        onOpenAuth={handleOpenAuth}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenAdmin={() => handleSelectTab('admin')}
        onScrollToAuthor={handleScrollToAuthor}
      />

      <main className="container" style={{ flex: 1, paddingBottom: '2rem' }}>
        {/* HERO SECTION */}
        <Hero
          infoCount={infoCount}
          logicCount={logicCount}
          playedCount={playedCount}
        />

        {/* NAVIGATION TABS */}
        <TabsNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          isAdmin={isAdmin}
        />

        {/* ACTIVE VIEW */}
        {activeTab === 'home' && (
          <QuizView
            questions={questions}
            currentUser={currentUser}
            isAdmin={isAdmin}
            siteConfig={siteConfig}
            onUpdateSiteConfig={handleUpdateSiteConfig}
            onUpdateUserStats={handleUpdateUserStats}
            onOpenAuth={handleOpenAuth}
            onOpenAddToTopic={handleOpenAddToTopic}
            onOpenEditQuestion={handleOpenEditModal}
            onDeleteQuestion={handleDeleteQuestion}
            onDeleteTopic={handleDeleteTopic}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'riddles' && (
          <RiddlesView
            questions={questions}
            isAdmin={isAdmin}
          />
        )}

        {activeTab === 'tournament' && (
          <TournamentView
            questions={questions}
            currentUser={currentUser}
            allUsers={allUsers}
            onUpdateUserStats={handleUpdateUserStats}
            onOpenAuth={handleOpenAuth}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            allUsers={allUsers}
            currentUser={currentUser}
            onlineIds={onlineIds}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {activeTab === 'chat' && (
          <ChatView
            currentUser={currentUser}
            isAdmin={isAdmin}
            allUsers={allUsers}
            onlineIds={onlineIds}
            initialMessages={chatMessages}
            initialLocked={chatLocked}
            onSyncOnlineIds={setOnlineIds}
            onOpenAuth={handleOpenAuth}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'admin' && isAdmin && (
          <AdminView
            questions={questions}
            allUsers={allUsers}
            onlineIds={onlineIds}
            siteConfig={siteConfig}
            onUpdateSiteConfig={handleUpdateSiteConfig}
            creatorInfo={creatorInfo}
            onUpdateCreatorInfo={handleUpdateCreatorInfo}
            onOpenAddModal={handleOpenAddModal}
            onOpenEditModal={handleOpenEditModal}
            onDeleteQuestion={handleDeleteQuestion}
            onResetQuestions={handleResetQuestions}
            onExportQuestions={handleExportQuestions}
            onDeleteUser={handleDeleteUser}
            onLogoutAdmin={handleLogoutAdmin}
            onShowToast={showToast}
          />
        )}

        {/* AUTHOR CARD */}
        <CreatorCard creatorInfo={creatorInfo} />
      </main>

      {/* FOOTER */}
      <Footer onScrollToAuthor={handleScrollToAuthor} creatorInfo={creatorInfo} />

      {/* MODALS */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        currentUser={currentUser}
        isAdmin={isAdmin}
        allUsers={allUsers}
        onUserLogin={handleUserLogin}
        onShowToast={showToast}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        currentUser={currentUser}
        isAdmin={isAdmin}
        allUsers={allUsers}
        onUpdateAvatar={handleUpdateAvatar}
        onUpdateProfile={handleUpdateProfile}
        onAdminLogin={handleAdminLoginFromProfile}
        onOpenAdminPanel={() => {
          setIsProfileOpen(false);
          setActiveTab('admin');
        }}
        onLogout={handleLogout}
        onShowToast={showToast}
      />

      <QuestionModal
        isOpen={isQuestionModalOpen}
        onClose={() => setIsQuestionModalOpen(false)}
        editingQuestion={editingQuestion}
        defaultTopic={defaultTopicForModal}
        existingTopics={[...new Set(questions.map(q => q.subcategory).filter(Boolean))]}
        onSaveQuestion={handleSaveQuestion}
        onShowToast={showToast}
      />
        </>
      )}
    </div>
  );
}
