import React, { useState, useEffect, useRef } from 'react';
import UserAvatar from '../UserAvatar';

const CHAT_CACHE_KEY = 'infologik_chat_messages';

function getCachedMessages() {
  try {
    const raw = localStorage.getItem(CHAT_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveCachedMessages(msgs) {
  try {
    localStorage.setItem(CHAT_CACHE_KEY, JSON.stringify((msgs || []).slice(-200)));
  } catch (e) {}
}

export default function ChatView({
  currentUser,
  isAdmin,
  allUsers,
  onlineIds = [],
  initialMessages = [],
  initialLocked = false,
  onSyncOnlineIds,
  onOpenAuth,
  onShowToast
}) {
  const [messages, setMessages] = useState(() => {
    const cached = getCachedMessages();
    return initialMessages.length > 0 ? initialMessages : cached;
  });
  const [chatLocked, setChatLocked] = useState(initialLocked);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const onlineSet = new Set(onlineIds);
  const onlineUsers = allUsers.filter(u => onlineSet.has(u.id));

  const fetchChat = async () => {
    try {
      const resp = await fetch('/api/chat', { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data?.ok) {
        if (Array.isArray(data.messages)) {
          if (data.messages.length === 0 && !data.chatClearedAt) {
            const cached = getCachedMessages();
            if (cached.length > 0) {
              const syncResp = await fetch('/api/chat/sync', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: cached })
              });
              const syncData = await syncResp.json();
              if (syncData?.ok && Array.isArray(syncData.messages)) {
                setMessages(syncData.messages);
                saveCachedMessages(syncData.messages);
              }
            } else {
              setMessages([]);
            }
          } else {
            setMessages(data.messages);
            saveCachedMessages(data.messages);
          }
        }
        if (typeof data.chatLocked === 'boolean') setChatLocked(data.chatLocked);
        if (Array.isArray(data.onlineIds) && onSyncOnlineIds) {
          onSyncOnlineIds(data.onlineIds);
        }
      }
    } catch (e) {}
  };

  useEffect(() => {
    fetchChat();
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchChat();
      }
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth('user');
      return;
    }
    if (chatLocked) {
      onShowToast('🔒 Chat guruhi admin tomonidan bloklangan!');
      return;
    }
    const trimmed = text.trim();
    if (!trimmed) return;

    setSending(true);
    try {
      const resp = await fetch('/api/chat/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          userName: currentUser.name,
          avatarBase64: currentUser.avatarBase64 || null,
          isAdmin: Boolean(isAdmin),
          text: trimmed
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data?.ok) {
        if (resp.status === 403) setChatLocked(true);
        onShowToast(data?.error || 'Xabar yuborilmadi!');
        return;
      }
      const nextMsgs = data.messages || [];
      setMessages(nextMsgs);
      saveCachedMessages(nextMsgs);
      setText('');
    } catch (e) {
      onShowToast("❌ Server bilan bog'lanishda xatolik!");
    } finally {
      setSending(false);
    }
  };

  const handleToggleLock = async () => {
    try {
      const nextLocked = !chatLocked;
      const resp = await fetch('/api/chat/toggle-lock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locked: nextLocked })
      });
      const data = await resp.json();
      if (data?.ok) {
        setChatLocked(data.chatLocked);
        onShowToast(
          data.chatLocked
            ? '🔒 Umumiy chat guruhi bloklandi!'
            : '🔓 Umumiy chat guruhi ochildi!'
        );
      }
    } catch (e) {
      onShowToast('❌ Amal bajarilmadi!');
    }
  };

  const handleDeleteMessage = async (msgId) => {
    try {
      const resp = await fetch(`/api/chat/${encodeURIComponent(msgId)}`, {
        method: 'DELETE'
      });
      const data = await resp.json();
      if (data?.ok && Array.isArray(data.messages)) {
        setMessages(data.messages);
        saveCachedMessages(data.messages);
      }
    } catch (e) {}
  };

  const handleClearChat = async () => {
    if (!confirm('Barcha chat xabarlarini butunlay o\'chirib tashlashni xohlaysizmi?')) return;
    await handleDeleteMessage('clear');
    saveCachedMessages([]);
    onShowToast('🗑️ Barcha chat xabarlari o\'chirildi!');
  };

  const formatTime = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  };

  return (
    <div id="section-chat" className="chat-panel">
      <div className="chat-header">
        <div>
          <h2>💬 Umumiy Chat Guruhi</h2>
          <div className="chat-status-row">
            <span className="status-pill online">
              <span className="status-dot online" />
              {onlineUsers.length} ta foydalanuvchi online
            </span>
            {chatLocked && (
              <span className="status-pill locked">
                🔒 Chat bloklangan
              </span>
            )}
          </div>
        </div>

        {isAdmin && (
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={chatLocked ? 'btn-primary' : 'btn-danger'}
              onClick={handleToggleLock}
              style={{ padding: '0.6rem 1.1rem', fontSize: '0.88rem' }}
            >
              {chatLocked ? '🔓 Chatni ochish' : '🔒 Chatni bloklash'}
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={handleClearChat}
              style={{ padding: '0.6rem 1rem', fontSize: '0.88rem' }}
            >
              🗑️ Hammasini o'chirish
            </button>
          </div>
        )}
      </div>

      {/* ONLINE FOYDALANUVCHILAR QATORI */}
      {onlineUsers.length > 0 && (
        <div className="chat-online-strip">
          {onlineUsers.map((u) => (
            <div key={u.id} className="chat-online-chip">
              <UserAvatar user={u} size="24px" />
              <span>{u.name}</span>
              <span className="status-dot online" />
            </div>
          ))}
        </div>
      )}

      {/* XABARLAR RO'YXATI */}
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', margin: 'auto', padding: '2rem 1rem' }}>
            Hozircha xabarlar yo'q. Birinchi bo'lib salom yo'llang! 👋
          </div>
        ) : (
          messages.map((m) => {
            const isMine = currentUser && m.userId === currentUser.id;
            const isSenderOnline = onlineSet.has(m.userId);
            return (
              <div key={m.id} className={`chat-msg-row ${isMine ? 'mine' : ''}`}>
                {!isMine && (
                  <div style={{ position: 'relative' }}>
                    <UserAvatar
                      user={{ name: m.userName, avatarBase64: m.avatarBase64 }}
                      size="34px"
                    />
                    <span className={`status-dot corner ${isSenderOnline ? 'online' : 'offline'}`} />
                  </div>
                )}

                <div className={`chat-bubble ${isMine ? 'mine' : ''}`}>
                  <div className="chat-bubble-meta">
                    <span className="chat-sender-name">
                      {isMine ? 'Siz' : m.userName}
                      {m.isAdmin && <span className="chat-admin-tag">👑 Admin</span>}
                    </span>
                    <span className="chat-time">{formatTime(m.createdAt)}</span>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(m.id)}
                        title="Xabarni o'chirish"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.78rem',
                          marginLeft: '0.25rem'
                        }}
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                  <div className="chat-bubble-text">{m.text}</div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* XABAR YOZISH QISMI */}
      {chatLocked ? (
        <div className="chat-locked-banner">
          🔒 Chat guruhi admin tomonidan vaqtincha bloklangan — hozircha xabar yozib bo'lmaydi.
        </div>
      ) : !currentUser ? (
        <div className="chat-locked-banner" style={{ justifyContent: 'space-between' }}>
          <span>Chatda yozish uchun avval tizimga kiring</span>
          <button type="button" className="btn-primary" onClick={() => onOpenAuth('user')} style={{ padding: '0.5rem 1rem' }}>
            👤 Kirish
          </button>
        </div>
      ) : (
        <form className="chat-input-form" onSubmit={handleSend}>
          <input
            type="text"
            className="chat-input"
            placeholder="Xabaringizni yozing..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={800}
            disabled={sending}
          />
          <button
            type="submit"
            className="btn-primary"
            disabled={sending || !text.trim()}
            style={{ padding: '0.75rem 1.4rem', borderRadius: '12px' }}
          >
            {sending ? '⏳' : '📤 Yuborish'}
          </button>
        </form>
      )}
    </div>
  );
}
