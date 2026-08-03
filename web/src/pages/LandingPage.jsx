import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, QrCode, TrendingUp, CreditCard, Sparkles, CheckCircle2, Ticket, Zap, Shield, ChevronRight, Lock } from 'lucide-react';

export default function LandingPage({ onNavigate }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ width: '100%', background: 'var(--bg-light)', color: 'var(--text-primary-light)', overflowX: 'hidden' }}
    >
      
      {/* 1. HERO SECTION */}
      <section style={{ position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center', padding: '60px 24px', background: 'radial-gradient(circle at 90% 10%, rgba(50, 89, 232, 0.08) 0%, transparent 60%), radial-gradient(circle at 10% 90%, rgba(21, 44, 140, 0.06) 0%, transparent 50%), #F7F8FB' }}>
        
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 48, alignItems: 'center', width: '100%' }}>
          
          {/* Left Column: Narrative Presentation */}
          <div style={{ zIndex: 10 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 18px', borderRadius: 9999, background: '#213FC0', color: '#FFFFFF', fontSize: 13, fontWeight: 800, marginBottom: 20, boxShadow: '0 4px 12px rgba(33,63,192,0.25)' }}>
              <Sparkles size={16} color="#06B6D4" /> YOUR PROFESSIONAL TICKETING PARTNER
            </div>

            <h1 style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.15, color: '#0F172A', letterSpacing: '-0.03em', marginBottom: 20 }}>
              Platform Tiket Konser & Acara <br />
              <span style={{ color: '#152C8C' }}>
                Resmi, Cepat & Terpercaya
              </span>
            </h1>

            <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.7, maxWidth: 540, marginBottom: 32, fontWeight: 500 }}>
              Ekosistem ticketing modern ArtatixHub yang menghubungkan promotor resmi dengan ratusan ribu penggemar musik live. Dilengkapi fitur holding seat 15 menit dan verifikasi instan.
            </p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button 
                onClick={() => onNavigate('explore')} 
                className="btn btn-primary" 
                style={{ padding: '14px 34px', fontSize: 15, borderRadius: 9999, background: '#213FC0', fontWeight: 800 }}
              >
                Jelajah Katalog Event <ArrowRight size={18} />
              </button>

              <button 
                onClick={() => onNavigate('register')} 
                className="btn btn-outline" 
                style={{ padding: '14px 30px', fontSize: 15, borderRadius: 9999, fontWeight: 700, borderColor: '#213FC0', color: '#213FC0' }}
              >
                Daftar Akun Baru
              </button>
            </div>
          </div>

          {/* Right Column: Artatix Ticket Graphic */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <motion.div 
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              style={{
                width: '100%',
                maxWidth: 440,
                background: '#FFFFFF',
                border: '2px solid #213FC0',
                borderRadius: 24,
                padding: 28,
                boxShadow: '0 20px 45px rgba(21,44,140,0.15)',
                transform: 'rotate(-2deg)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, paddingBottom: 14, borderBottom: '1px dashed #CBD5E1' }}>
                <span style={{ fontSize: 12, fontWeight: 900, color: '#152C8C', letterSpacing: '0.1em' }}>OFFICIAL CONCERT PASS</span>
                <span className="badge badge-paid" style={{ background: '#22C55E', color: '#FFF' }}>VERIFIED TIKET</span>
              </div>

              <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
                <div style={{ width: 68, height: 68, borderRadius: 16, background: 'linear-gradient(135deg, #152C8C, #3259E8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ticket size={34} color="#FFF" />
                </div>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 900, color: '#0F172A' }}>Coldplay: Music of Spheres</h3>
                  <p style={{ fontSize: 13, color: '#64748B', marginTop: 4, fontWeight: 600 }}>GBK Stadium, Jakarta • VIP Front Row</p>
                </div>
              </div>

              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: 14, borderRadius: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 11, color: '#64748B', fontWeight: 800 }}>RESERVATION STATUS</div>
                  <div style={{ fontSize: 13, fontWeight: 900, color: '#16A34A', marginTop: 2 }}>HOLDING SEAT ACTIVE</div>
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, color: '#D97706', fontFamily: 'monospace' }}>14:59</div>
              </div>

              <button 
                onClick={() => onNavigate('home')} 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '12px', fontSize: 14, fontWeight: 800, justifyContent: 'center', background: '#213FC0', borderRadius: 9999 }}
              >
                Pilih Konser & Pesan Tiket
              </button>
            </motion.div>
          </div>

        </div>

      </section>

      {/* 2. HOW IT WORKS 4-STEP TIMELINE */}
      <section style={{ padding: '70px 24px', background: '#FFFFFF', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <span style={{ fontSize: 13, fontWeight: 900, color: '#213FC0', textTransform: 'uppercase', letterSpacing: '0.1em' }}>CARA KERJA</span>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: '#0F172A', marginTop: 6 }}>4 Langkah Mudah Memesan Tiket di ArtatixHub</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[
              { num: '01', title: 'Pilih Konser & Seat', desc: 'Cari event musik impianmu dan tentukan kategori kursi VIP atau Festival.' },
              { num: '02', title: 'Holding Seat 15 Menit', desc: 'Sistem mengunci kuota tiketmu selama 15 menit tanpa takut diambil orang.' },
              { num: '03', title: 'Transfer Bank Resmi', desc: 'Lakukan pembayaran via transfer bank BCA/Mandiri & unggah foto resi.' },
              { num: '04', title: 'Terbit E-Ticket QR', desc: 'E-Ticket QR Code resmi langsung diterbitkan & siap dipindai di gate venue.' },
            ].map((step, idx) => (
              <div key={idx} style={{ padding: 26, borderRadius: 20, background: '#F7F8FB', border: '1px solid var(--border-light)', position: 'relative' }}>
                <div style={{ fontSize: 34, fontWeight: 900, color: '#152C8C', marginBottom: 10 }}>{step.num}</div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#0F172A', marginBottom: 8 }}>{step.title}</h4>
                <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6, fontWeight: 500 }}>{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. EXCLUSIVE PLATFORM GUARANTEES */}
      <section style={{ padding: '70px 24px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 32, fontWeight: 900, color: '#0F172A', marginBottom: 10 }}>Keunggulan Utama ArtatixHub</h2>
          <p style={{ fontSize: 15, color: '#475569', maxWidth: 540, margin: '0 auto', fontWeight: 500 }}>Solusi keamanan & kenyamanan tingkat tinggi untuk promotor dan penonton.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
          <div style={{ padding: 28, borderRadius: 20, background: '#FFFFFF', border: '1px solid var(--border-light)', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(34,197,94,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
              <ShieldCheck size={26} color="#16A34A" />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', marginBottom: 8 }}>Tiket 100% Guaranteed Resmi</h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, fontWeight: 500 }}>Terhubung langsung dengan promotor resmi konser tanpa ada calo atau tiket palsu.</p>
          </div>

          <div style={{ padding: 28, borderRadius: 20, background: '#FFFFFF', border: '1px solid var(--border-light)', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(33,63,192,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
              <QrCode size={26} color="#213FC0" />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', marginBottom: 8 }}>Pindai QR Fast-Gate Check-in</h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, fontWeight: 500 }}>E-Ticket QR Code dengan keamanan kriptografi SHA256 mencegah pemalsuan tiket.</p>
          </div>

          <div style={{ padding: 28, borderRadius: 20, background: '#FFFFFF', border: '1px solid var(--border-light)', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(245,158,11,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
              <Lock size={26} color="#D97706" />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', marginBottom: 8 }}>Reservasi Kuota Real-Time</h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, fontWeight: 500 }}>Sistem database MySQL2 InnoDB dengan komitmen transaksi ACID yang aman saat war ticket.</p>
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION BANNER */}
      <section style={{ padding: '0 24px 70px 24px' }}>
        <div 
          style={{ 
            maxWidth: 1280, 
            margin: '0 auto', 
            padding: '50px 32px', 
            borderRadius: 24, 
            textAlign: 'center',
            background: '#152C8C',
            color: '#FFFFFF',
            boxShadow: '0 12px 35px rgba(21,44,140,0.2)'
          }}
        >
          <h2 style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF', marginBottom: 14 }}>
            Siap Memulai Pengalaman Nonton Konser Terbaik?
          </h2>
          <p style={{ fontSize: 15, color: '#CBD5E1', maxWidth: 520, margin: '0 auto 28px auto', fontWeight: 500 }}>
            Daftarkan dirimu sekarang dan nikmati kemudahan reservasi tiket konser favoritmu.
          </p>

          <button onClick={() => onNavigate('register')} className="btn btn-primary" style={{ padding: '14px 36px', fontSize: 15, fontWeight: 800, background: '#3259E8', borderRadius: 9999 }}>
            Daftar Akun Sekarang <ArrowRight size={18} />
          </button>
        </div>
      </section>

    </motion.div>
  );
}
