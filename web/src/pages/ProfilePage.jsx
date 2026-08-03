import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, ShieldCheck, KeyRound, LogOut, CheckCircle2 } from 'lucide-react';

export default function ProfilePage({ onNavigate }) {
  const { user, logout } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSuccessMsg('Profil berhasil diperbarui!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleLogout = () => {
    logout();
    if (onNavigate) onNavigate('landing');
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 24px 64px 24px' }}>
      
      {/* Profile Header Card */}
      <div className="glass-panel" style={{ padding: 32, borderRadius: 24, textAlign: 'center', marginBottom: 32 }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #7C3AED, #06B6D4)', color: '#FFF', fontSize: 32, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', boxShadow: '0 8px 24px rgba(124,58,237,0.4)' }}>
          {user?.name ? user.name.substring(0, 2).toUpperCase() : 'US'}
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#F8FAFC', marginBottom: 4 }}>{user?.name}</h2>
        <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 12 }}>{user?.email}</p>
        <span className="badge badge-paid" style={{ fontSize: 12 }}>
          <ShieldCheck size={14} style={{ marginRight: 4 }} /> Akun {user?.role} Terverifikasi
        </span>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSaveProfile} className="glass-panel" style={{ padding: 32, borderRadius: 24, marginBottom: 32 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--border-dark)' }}>
          Informasi Akun
        </h3>

        {successMsg && (
          <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(34,197,94,0.15)', border: '1px solid #22C55E', color: '#22C55E', fontSize: 14, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={16} /> {successMsg}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Nama Lengkap</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Alamat Email (Read-only)</label>
            <input
              type="email"
              disabled
              value={user?.email || ''}
              className="input-field"
              style={{ opacity: 0.6 }}
            />
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Nomor Telepon / WhatsApp</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: 12, fontSize: 15, justifyContent: 'center', marginTop: 8 }}>
            Simpan Perubahan
          </button>
        </div>
      </form>

      {/* Logout Action */}
      <button onClick={handleLogout} className="btn btn-danger" style={{ width: '100%', padding: 14, fontSize: 15, justifyContent: 'center' }}>
        <LogOut size={18} /> Keluar dari Akun
      </button>

    </div>
  );
}
