import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Ticket, Mail, Lock, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function LoginPage({ onNavigate, navState }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const registerSuccessMsg = navState?.registerSuccess;
  const redirectNoticeMsg = navState?.redirectNotice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const authData = await login(email, password);
      const userRole = authData?.user?.role || authData?.role;
      if (userRole === 'ADMIN') {
        onNavigate('admin-dashboard');
      } else {
        onNavigate('home');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Login gagal. Periksa email dan kata sandi Anda.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 440, margin: '40px auto', padding: '0 24px' }}>
      <div className="glass-panel" style={{ padding: 36, borderRadius: 24, textAlign: 'center' }}>
        
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg, #7C3AED, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', boxShadow: '0 4px 20px rgba(124,58,237,0.4)' }}>
          <Ticket size={28} color="#FFF" />
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#F8FAFC', marginBottom: 6 }}>
          Masuk ke ConcertHub
        </h2>
        <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 24 }}>
          Akses tiket konser impianmu dalam satu platform.
        </p>

        {registerSuccessMsg && (
          <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(34,197,94,0.15)', border: '1px solid #22C55E', color: '#22C55E', fontSize: 13, marginBottom: 20, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
            <CheckCircle2 size={16} /> {registerSuccessMsg}
          </div>
        )}

        {redirectNoticeMsg && !registerSuccessMsg && (
          <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(245,158,11,0.15)', border: '1px solid #F59E0B', color: '#F59E0B', fontSize: 13, marginBottom: 20, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
            <AlertCircle size={16} /> {redirectNoticeMsg}
          </div>
        )}

        {errorMsg && (
          <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(239,68,68,0.15)', border: '1px solid #EF4444', color: '#EF4444', fontSize: 13, marginBottom: 20, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={16} /> {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'left' }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 14, top: 14, color: '#64748B' }} />
              <input
                type="email"
                required
                placeholder="budi@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                style={{ paddingLeft: 40 }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Kata Sandi</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 14, top: 14, color: '#64748B' }} />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                style={{ paddingLeft: 40 }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary"
            style={{ width: '100%', padding: '14px', fontSize: 15, justifyContent: 'center', marginTop: 8 }}
          >
            {isSubmitting ? 'Memproses...' : 'Masuk Sekarang'} <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ marginTop: 24, fontSize: 14, color: '#94A3B8' }}>
          Belum punya akun?{' '}
          <span onClick={() => onNavigate('register')} style={{ color: '#7C3AED', fontWeight: 700, cursor: 'pointer' }}>
            Daftar Sekarang
          </span>
        </div>

      </div>
    </div>
  );
}
