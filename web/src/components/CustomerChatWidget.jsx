import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchApi } from '../services/api';
import { MessageSquare, X, Send, ShieldCheck, User, RefreshCw, Sparkles } from 'lucide-react';

export default function CustomerChatWidget() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadMessages = async () => {
    if (!user) return;
    try {
      const res = await fetchApi('/chat');
      const list = res.data || [];
      setMessages(list);

      // Count unread admin replies
      const unread = list.filter((m) => m.is_admin_reply && !m.is_read).length;
      setUnreadCount(unread);

      // If drawer is open and there are unread messages, mark them as read
      if (isOpen && unread > 0) {
        await fetchApi('/chat/read', { method: 'PATCH' });
        setUnreadCount(0);
      }
    } catch (err) {
      console.error('Failed to load chat messages:', err);
    }
  };

  useEffect(() => {
    if (user && user.role !== 'ADMIN') {
      loadMessages();
      const interval = setInterval(loadMessages, 4000);
      return () => clearInterval(interval);
    }
  }, [user, isOpen]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || sending) return;

    setSending(true);
    try {
      const text = inputMessage.trim();
      setInputMessage('');

      // Optimistic update
      const tempMsg = {
        id: 'temp-' + Date.now(),
        sender_id: user.id,
        sender_name: user.name,
        message: text,
        is_admin_reply: false,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, tempMsg]);

      await fetchApi('/chat', {
        method: 'POST',
        body: JSON.stringify({ message: text }),
      });

      loadMessages();
    } catch (err) {
      console.error('Failed to send chat:', err);
    } finally {
      setSending(false);
    }
  };

  if (!user || user.role === 'ADMIN') return null;

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999 }}>
      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div 
          className="glass-panel"
          style={{
            width: 360,
            height: 480,
            borderRadius: 20,
            marginBottom: 12,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
            border: '1px solid rgba(124,58,237,0.3)',
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Header */}
          <div style={{ padding: '14px 18px', background: 'linear-gradient(135deg, #1E1B4B, #0F172A)', borderBottom: '1px solid #1E293B', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg, #7C3AED, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={18} color="#FFF" />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#F8FAFC' }}>ConcertHub Support</div>
                <div style={{ fontSize: 11, color: '#10B981', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981' }}></span> Operator Online
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 4 }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div style={{ flex: 1, padding: 16, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {messages.length === 0 ? (
              <div style={{ margin: 'auto', textAlign: 'center', padding: '0 20px', color: '#94A3B8' }}>
                <Sparkles size={32} color="#7C3AED" style={{ marginBottom: 8 }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: '#F8FAFC', marginBottom: 4 }}>Halo, {user.name.split(' ')[0]}!</div>
                <div style={{ fontSize: 12 }}>Ada yang bisa kami bantu seputar tiket atau konser? Silakan ketik pesan Anda di bawah.</div>
              </div>
            ) : (
              messages.map((msg) => {
                const isAdmin = msg.is_admin_reply;
                return (
                  <div 
                    key={msg.id}
                    style={{
                      alignSelf: isAdmin ? 'flex-start' : 'flex-end',
                      maxWidth: '82%',
                    }}
                  >
                    <div 
                      style={{
                        padding: '10px 14px',
                        borderRadius: isAdmin ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
                        background: isAdmin ? '#1E293B' : 'linear-gradient(135deg, #7C3AED, #4F46E5)',
                        color: '#F8FAFC',
                        fontSize: 13,
                        lineHeight: 1.5,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        border: isAdmin ? '1px solid #334155' : 'none',
                      }}
                    >
                      {isAdmin && (
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#06B6D4', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                          <ShieldCheck size={12} /> Admin Support
                        </div>
                      )}
                      {msg.message}
                    </div>
                    <div style={{ fontSize: 10, color: '#64748B', marginTop: 4, textAlign: isAdmin ? 'left' : 'right' }}>
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSendMessage} style={{ padding: 12, background: '#0F172A', borderTop: '1px solid #1E293B', display: 'flex', gap: 8 }}>
            <input 
              type="text"
              placeholder="Tulis pertanyaan ke admin..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              style={{
                flex: 1,
                background: '#1E293B',
                border: '1px solid #334155',
                borderRadius: 12,
                padding: '10px 14px',
                color: '#F8FAFC',
                fontSize: 13,
                outline: 'none',
              }}
            />
            <button 
              type="submit"
              disabled={sending || !inputMessage.trim()}
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                border: 'none',
                color: '#FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: sending || !inputMessage.trim() ? 'not-allowed' : 'pointer',
                opacity: sending || !inputMessage.trim() ? 0.5 : 1,
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button 
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen && unreadCount > 0) {
            fetchApi('/chat/read', { method: 'PATCH' });
            setUnreadCount(0);
          }
        }}
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
          border: '2px solid rgba(255,255,255,0.2)',
          color: '#FFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 8px 25px rgba(124,58,237,0.5)',
          position: 'relative',
          transition: 'all 0.3s ease',
        }}
        title="Live Support Chat"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}

        {!isOpen && unreadCount > 0 && (
          <span 
            style={{
              position: 'absolute',
              top: -2,
              right: -2,
              background: '#EF4444',
              color: '#FFF',
              fontSize: 11,
              fontWeight: 800,
              borderRadius: '50%',
              width: 20,
              height: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #0F172A',
            }}
          >
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
}
