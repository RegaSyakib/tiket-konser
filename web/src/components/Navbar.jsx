import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Ticket, Search, Sun, Moon, User, LogOut, Shield, Globe, Menu, X } from 'lucide-react';

export default function Navbar({ onNavigate, activePage, onSearch }) {
  const { user, logout, theme, toggleTheme, isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchQuery);
    if (onNavigate) onNavigate('explore');
    setShowSearchModal(false);
  };

  return (
    <div style={{ width: '100%', position: 'sticky', top: 0, zIndex: 100 }}>
      {/* Main Header (Artatix Royal Blue #152C8C) */}
      <header style={{ backgroundColor: '#152C8C', padding: '14px 24px', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          
          {/* Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
          >
            <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg, #3259E8, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
              <Ticket size={22} color="#FFFFFF" />
            </div>
            <div>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                Artatix<span style={{ color: '#06B6D4' }}>Hub</span>
              </span>
            </div>
          </div>

          {/* Center Pill Navigation Container (Artatix #213FC0 style) */}
          <nav className="hidden md:flex" style={{ background: '#213FC0', borderRadius: 9999, padding: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
            <button 
              onClick={() => onNavigate('home')} 
              style={{
                background: activePage === 'home' ? '#3259E8' : 'transparent',
                color: '#FFFFFF',
                border: 'none',
                padding: '8px 20px',
                borderRadius: 9999,
                fontSize: 14,
                fontWeight: activePage === 'home' ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Beranda
            </button>
            <button 
              onClick={() => onNavigate('explore')} 
              style={{
                background: activePage === 'explore' ? '#3259E8' : 'transparent',
                color: '#FFFFFF',
                border: 'none',
                padding: '8px 20px',
                borderRadius: 9999,
                fontSize: 14,
                fontWeight: activePage === 'explore' ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Jelajah
            </button>
            {user && (
              <button 
                onClick={() => onNavigate('history')} 
                style={{
                  background: activePage === 'history' ? '#3259E8' : 'transparent',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '8px 20px',
                  borderRadius: 9999,
                  fontSize: 14,
                  fontWeight: activePage === 'history' ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                Tiket Saya
              </button>
            )}
            <button 
              onClick={() => onNavigate('explore')} 
              style={{
                background: activePage === 'about' ? '#3259E8' : 'transparent',
                color: '#FFFFFF',
                border: 'none',
                padding: '8px 20px',
                borderRadius: 9999,
                fontSize: 14,
                fontWeight: activePage === 'about' ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Tentang
            </button>

            {isAdmin && (
              <button 
                onClick={() => onNavigate('admin-dashboard')} 
                style={{
                  background: '#F59E0B',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: 9999,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginLeft: 4,
                }}
              >
                <Shield size={14} /> Admin
              </button>
            )}
          </nav>

          {/* Right Action Items */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Language Tag */}
            <div className="hidden md:flex" style={{ background: '#213FC0', borderRadius: 9999, padding: '6px 14px', color: '#FFFFFF', fontSize: 13, fontWeight: 700, alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <Globe size={15} /> ID
            </div>

            {/* Quick Search Button */}
            <button 
              onClick={() => setShowSearchModal(true)} 
              style={{ width: 40, height: 40, borderRadius: 9999, background: '#213FC0', border: 'none', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              title="Cari Acara"
            >
              <Search size={18} />
            </button>

            {/* Dark Mode Toggle */}
            <button 
              onClick={toggleTheme} 
              style={{ width: 40, height: 40, borderRadius: 9999, background: '#213FC0', border: 'none', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              title="Toggle Light/Dark Mode"
            >
              {theme === 'dark' ? <Sun size={18} color="#F59E0B" /> : <Moon size={18} color="#FFFFFF" />}
            </button>

            {user ? (
              <div style={{ position: 'relative' }}>
                <div 
                  onClick={() => setDropdownOpen(!dropdownOpen)} 
                  style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', background: '#213FC0', padding: '6px 14px', borderRadius: 9999, color: '#FFFFFF' }}
                >
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#3259E8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12, color: '#FFF' }}>
                    {user.name.substring(0, 2).toUpperCase()}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{user.name.split(' ')[0]}</span>
                </div>

                {dropdownOpen && (
                  <div className="glass-panel" style={{ position: 'absolute', right: 0, top: 48, width: 190, padding: 8, display: 'flex', flexDirection: 'column', gap: 4, zIndex: 200, background: '#FFFFFF', color: '#0F172A', boxShadow: '0 10px 30px rgba(0,0,0,0.2)', borderRadius: 16 }}>
                    <button 
                      onClick={() => { onNavigate('profile'); setDropdownOpen(false); }} 
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'none', border: 'none', color: '#0F172A', borderRadius: 8, cursor: 'pointer', textAlign: 'left', width: '100%', fontSize: 13, fontWeight: 600 }}
                    >
                      <User size={16} color="#213FC0" /> Profil Saya
                    </button>
                    <button 
                      onClick={() => { logout(); setDropdownOpen(false); onNavigate('landing'); }} 
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'rgba(239,68,68,0.1)', border: 'none', color: '#EF4444', borderRadius: 8, cursor: 'pointer', textAlign: 'left', width: '100%', fontSize: 13, fontWeight: 600 }}
                    >
                      <LogOut size={16} /> Keluar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <button 
                  onClick={() => onNavigate('login')} 
                  style={{ background: '#213FC0', color: '#FFFFFF', border: 'none', padding: '8px 18px', borderRadius: 9999, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
                >
                  Masuk
                </button>
                <button 
                  onClick={() => onNavigate('register')} 
                  style={{ background: '#3259E8', color: '#FFFFFF', border: 'none', padding: '8px 18px', borderRadius: 9999, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
                >
                  Daftar
                </button>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex md:hidden"
              style={{ width: 40, height: 40, borderRadius: 9999, background: '#213FC0', border: 'none', color: '#FFFFFF', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div style={{ padding: '16px 0', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }} style={{ background: 'none', border: 'none', color: '#FFF', textAlign: 'left', fontSize: 15, fontWeight: 600, padding: '8px 0' }}>Beranda</button>
            <button onClick={() => { onNavigate('explore'); setMobileMenuOpen(false); }} style={{ background: 'none', border: 'none', color: '#FFF', textAlign: 'left', fontSize: 15, fontWeight: 600, padding: '8px 0' }}>Jelajah</button>
            {user && <button onClick={() => { onNavigate('history'); setMobileMenuOpen(false); }} style={{ background: 'none', border: 'none', color: '#FFF', textAlign: 'left', fontSize: 15, fontWeight: 600, padding: '8px 0' }}>Tiket Saya</button>}
          </div>
        )}
      </header>

      {/* Search Modal Overlay */}
      {showSearchModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(13, 29, 87, 0.75)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 80, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ background: '#FFFFFF', borderRadius: 24, width: '100%', maxWidth: 560, padding: 24, boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>Cari Event & Concert</h3>
              <button onClick={() => setShowSearchModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit}>
              <div style={{ position: 'relative' }}>
                <Search size={20} style={{ position: 'absolute', left: 16, top: 14, color: '#213FC0' }} />
                <input
                  type="text"
                  autoFocus
                  placeholder="Ketik nama konser, artis, atau kota..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: 48, height: 48, fontSize: 15 }}
                />
              </div>
              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" onClick={() => setShowSearchModal(false)} className="btn btn-outline">Batal</button>
                <button type="submit" className="btn btn-primary">Temukan Event</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
