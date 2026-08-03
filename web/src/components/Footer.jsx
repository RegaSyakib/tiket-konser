import React from 'react';
import { Ticket, Heart, MessageCircle, Mail, Phone, MapPin, ExternalLink, Globe } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer style={{ backgroundColor: '#152C8C', color: '#FFFFFF', marginTop: 64, paddingTop: 60, paddingBottom: 32, paddingLeft: 24, paddingRight: 24 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 40 }}>
        
        {/* Top Footer Content */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, justifyContent: 'space-between' }}>
          
          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
            <div 
              onClick={() => onNavigate('home')} 
              style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #3259E8, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ticket size={24} color="#FFFFFF" />
              </div>
              <span style={{ fontSize: 24, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                Artatix<span style={{ color: '#06B6D4' }}>Hub</span>
              </span>
            </div>
            <h4 style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF', marginTop: 4 }}>
              Your Professional Ticketing Partner
            </h4>
            <p style={{ fontSize: 13, color: '#CBD5E1', lineHeight: 1.6 }}>
              Platform online resmi pemesanan tiket dan penyelenggaraan acara terdepan di Indonesia. Dapatkan akses langsung ke konser dan festival favoritmu dengan cepat dan aman.
            </p>
          </div>

          {/* Links 1: Tentang Kami */}
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', marginBottom: 16 }}>Tentang Kami</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: '#E2E8F0' }}>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Tentang Kami</span></li>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Hubungi Kami</span></li>
            </ul>
          </div>

          {/* Links 2: Informasi */}
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', marginBottom: 16 }}>Informasi</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: '#E2E8F0' }}>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Syarat & Ketentuan</span></li>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Kebijakan Privasi</span></li>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Validasi Tiket</span></li>
            </ul>
          </div>

          {/* Links 3: Kategori Event */}
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', marginBottom: 16 }}>Kategori Event</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: '#E2E8F0' }}>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Musik</span></li>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Pameran & Festival</span></li>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Wahana & Wisata</span></li>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Olahraga</span></li>
              <li><span onClick={() => onNavigate('explore')} style={{ cursor: 'pointer' }}>Semua Kategori</span></li>
            </ul>
          </div>

        </div>

        <hr style={{ borderColor: 'rgba(255, 255, 255, 0.15)', margin: 0 }} />

        {/* Bottom Footer Bar */}
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, fontSize: 14, color: '#CBD5E1' }}>
          <div>
            © 2026 ArtatixHub. Hak Cipta Dilindungi.
          </div>

          {/* Social Icons with SVG / Lucide Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" title="WhatsApp" style={{ color: '#FFFFFF' }}>
              <MessageCircle size={20} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" title="Instagram" style={{ color: '#FFFFFF' }}>
              <Globe size={20} />
            </a>
            <a href="mailto:support@artatixhub.com" title="Email Us" style={{ color: '#FFFFFF' }}>
              <Mail size={20} />
            </a>
            <a href="https://artatix.co.id" target="_blank" rel="noreferrer" title="Official Website" style={{ color: '#FFFFFF' }}>
              <ExternalLink size={20} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
