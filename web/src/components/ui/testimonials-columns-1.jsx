import React from 'react';
import { motion } from 'framer-motion';

export const TestimonialsColumn = ({ className, testimonials, duration = 15 }) => {
  return (
    <div className={className} style={{ overflow: 'hidden' }}>
      <motion.div
        animate={{
          translateY: '-50%',
        }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 24 }}
      >
        {[...new Array(2)].map((_, index) => (
          <React.Fragment key={index}>
            {testimonials.map(({ text, image, name, role }, i) => (
              <div 
                key={i} 
                className="glass-panel"
                style={{ 
                  padding: 24, 
                  borderRadius: 24, 
                  border: '1px solid var(--border-dark)', 
                  maxWidth: 320, 
                  width: '100%',
                  background: 'rgba(30, 41, 59, 0.85)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
                }}
              >
                <div style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.6 }}>"{text}"</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16 }}>
                  <img
                    src={image}
                    alt={name}
                    style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#F8FAFC' }}>{name}</div>
                    <div style={{ fontSize: 12, color: '#94A3B8' }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};

export const concertTestimonials = [
  {
    text: "Pesan tiket Coldplay lewat ConcertHub cepat banget! Fitur holding seat 15 menit bikin tenang saat isi data KTP tanpa takut tiket direbut orang.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    name: "Briana Patton",
    role: "Penggemar Musik Live",
  },
  {
    text: "E-Ticket QR Code instan terbit begitu pembayaran di-approve admin. Proses scan gate venue pas konser Sheila On 7 super lancar tanpa antre!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    name: "Budi Santoso",
    role: "Festival Goer Jakarta",
  },
  {
    text: "Sistem verifikasi resi transfer bank terpercaya. Platform tiket konser terlengkap & teraman di Indonesia!",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    name: "Siti Rahma",
    role: "K-Pop Superfan",
  },
  {
    text: "Als Promotor konser, dashboard back-office ConcertHub memudahkan kontrol kuota tiket dan verifikasi pembayaran ribuan penonton.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    name: "Adrian Wirawan",
    role: "Event Organizer CEO",
  },
  {
    text: "Pengalaman berburu tiket (war ticket) terbaik. Interface ultra modern, gerakannya smooth, dan bebas eror pas pembayaran.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    name: "Zainab Hussain",
    role: "Concert Lover",
  },
  {
    text: "Suka banget sama transparansi rincian biaya tanpa biaya tersembunyi. Promo vouchernya beneran bisa dipakai diskon!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    name: "Aliza Khan",
    role: "Music Critic",
  },
  {
    text: "Layanan customer support cepat & helpful saat mau ganti email pemegang tiket. Recommended banget buat yang hobi nonton konser!",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    name: "Farhan Siddiqui",
    role: "Rock Enthusiast",
  },
  {
    text: "Aplikasi tiket konser terbaik 2026. E-ticket QR-nya terenkripsi rapi & aman digunakan di venue mana saja.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    name: "Sana Sheikh",
    role: "Music Producer",
  },
  {
    text: "Dari ratusan platform tiket, ConcertHub yang paling stabil pas flash sale tiket festival besar.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    name: "Hassan Ali",
    role: "Indie Music Fan",
  },
];

export const Testimonials = () => {
  const firstColumn = concertTestimonials.slice(0, 3);
  const secondColumn = concertTestimonials.slice(3, 6);
  const thirdColumn = concertTestimonials.slice(6, 9);

  return (
    <section style={{ position: 'relative', margin: '60px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', maxWidth: 540, margin: '0 auto', textAlign: 'center' }}
        >
          <div style={{ border: '1px solid #7C3AED', padding: '4px 16px', borderRadius: 9999, fontSize: 12, fontWeight: 700, color: '#7C3AED', background: 'rgba(124, 58, 237, 0.15)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            TESTIMONI PENGGUNA
          </div>

          <h2 style={{ fontSize: 36, fontWeight: 900, marginTop: 16, color: '#F8FAFC', letterSpacing: '-0.02em' }}>
            Apa Kata Penikmat Konser Kami
          </h2>
          <p style={{ marginTop: 12, color: '#94A3B8', fontSize: 15 }}>
            Pengalaman nyata ribuan penonton yang memesan tiket konser resmi lewat ConcertHub.
          </p>
        </motion.div>

        {/* 3 Infinite Marquee Scrolling Columns */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 40, maxHeight: 600, overflow: 'hidden', maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)' }}>
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} duration={17} />
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
