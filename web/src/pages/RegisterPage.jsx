import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Ticket, Mail, Lock, User, Phone, AlertCircle, ArrowRight } from 'lucide-react';

export default function RegisterPage({ onNavigate }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await register({ name, email, password, phone });
      // Redirect to Login page with success message
      onNavigate('login', { registerSuccess: 'Pendaftaran akun berhasil! Silakan masuk dengan email dan kata sandi Anda.' });
    } catch (err) {
      setErrorMsg(err.message || 'Pendaftaran akun gagal. Silakan coba lagi.');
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
          Buat Akun ConcertHub
        </h2>
        <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 24 }}>
          Bergabunglah sekarang untuk memesan tiket konser impianmu.
        </p>

        {errorMsg && (
          <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(239,68,68,0.15)', border: '1px solid #EF4444', color: '#EF4444', fontSize: 13, marginBottom: 20, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={16} /> {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'left' }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Nama Lengkap</label>
            <div style={{ position: 'relative' }}>
              <User size={16} style={{ position: 'absolute', left: 14, top: 14, color: '#64748B' }} />
              <input
                type="text"
                required
                placeholder="Budi Santoso"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                style={{ paddingLeft: 40 }}
              />
            </div>
          </div>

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
            <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Nomor Telepon / WhatsApp</label>
            <div style={{ position: 'relative' }}>
              <Phone size={16} style={{ position: 'absolute', left: 14, top: 14, color: '#64748B' }} />
              <input
                type="tel"
                placeholder="081234567890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-field"
                style={{ paddingLeft: 40 }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Kata Sandi (Min 6 Karakter)</label>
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
            {isSubmitting ? 'Membuat Akun...' : 'Daftar Sekarang'} <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ marginTop: 24, fontSize: 14, color: '#94A3B8' }}>
          Sudah punya akun?{' '}
          <span onClick={() => onNavigate('login')} style={{ color: '#7C3AED', fontWeight: 700, cursor: 'pointer' }}>
            Masuk Sekarang
          </span>
        </div>

      </div>
    </div>
  );
}
