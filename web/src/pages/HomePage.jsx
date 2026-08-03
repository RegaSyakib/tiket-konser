import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchApi } from '../services/api';
import ConcertCard from '../components/ConcertCard';
import { 
  Flame, Sparkles, Clock, Music, ChevronRight, Play, ShieldCheck, 
  Search, Star, MapPin, Zap, X, ArrowRight, CheckCircle2, Compass, Layers, Filter
} from 'lucide-react';

export default function HomePage({ onSelectConcert, onNavigate }) {
  const [concerts, setConcerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedCity, setSelectedCity] = useState('Semua Kota');
  const [favorites, setFavorites] = useState([]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const heroSlides = [
    {
      id: 1,
      title: 'Artatix Live Stage: Coldplay Music of Spheres World Tour 2026',
      venue: 'Stadion Utama Gelora Bung Karno, Jakarta',
      date: '15 November 2026',
      image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1600&q=80',
      badge: 'OFFICIAL TICKETING PARTNER',
      price: 'Rp 800.000',
    },
    {
      id: 2,
      title: 'Sheila On 7: Concert Tour Tunggu Aku Di Jakarta',
      venue: 'JIExpo Kemayoran, Jakarta',
      date: '10 Desember 2026',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&q=80',
      badge: 'BEST SELLER EVENT',
      price: 'Rp 450.000',
    },
    {
      id: 3,
      title: 'BLACKPINK Born Pink World Stage Indonesia',
      venue: 'ICE BSD City, Tangerang',
      date: '20 Januari 2027',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80',
      badge: 'EXCLUSIVE STAGE',
      price: 'Rp 1.200.000',
    },
  ];

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetchApi('/concerts?limit=12');
        setConcerts(res.data || []);
      } catch (err) {
        console.error('Failed to fetch concerts:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [heroSlides.length]);

  const categories = [
    { name: 'Semua', icon: '🔥' },
    { name: 'Musik', icon: '🎵' },
    { name: 'Pameran', icon: '🎨' },
    { name: 'Wahana', icon: '🎡' },
    { name: 'Olahraga', icon: '⚽' },
    { name: 'Talkshow', icon: '🎙️' },
    { name: 'Pertunjukan', icon: '🎭' },
  ];

  const cities = ['Semua Kota', 'Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Bali', 'Semarang', 'Solo'];

  const filteredConcerts = concerts.filter((c) => {
    const matchCategory = selectedCategory === 'Semua' || (c.genre && c.genre.toLowerCase().includes(selectedCategory.toLowerCase()));
    const matchCity = selectedCity === 'Semua Kota' || (c.city_name && c.city_name.toLowerCase().includes(selectedCity.toLowerCase()));
    return matchCategory && matchCity;
  });

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const currentHero = heroSlides[activeSlideIndex];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 24px 64px 24px' }}
    >
      
      {/* 1. Hero Carousel Banner */}
      <div 
        style={{ 
          position: 'relative', 
          height: 380, 
          borderRadius: 24, 
          overflow: 'hidden', 
          marginBottom: 40,
          boxShadow: '0 12px 35px rgba(21, 44, 140, 0.15)',
          background: `linear-gradient(180deg, rgba(13, 29, 87, 0.2) 0%, rgba(13, 29, 87, 0.9) 100%), url(${currentHero.image}) center/cover no-repeat`,
          transition: 'background 0.6s ease-in-out',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 40,
        }}
      >
        <div style={{ maxWidth: 720, color: '#FFFFFF', zIndex: 10 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#213FC0', padding: '6px 16px', borderRadius: 9999, fontSize: 12, fontWeight: 800, marginBottom: 12 }}>
            <Sparkles size={14} color="#06B6D4" /> {currentHero.badge}
          </div>
          
          <h1 style={{ fontSize: 32, fontWeight: 900, lineHeight: 1.2, marginBottom: 12, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            {currentHero.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: '#E2E8F0', marginBottom: 20, flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', padding: '6px 14px', borderRadius: 9999 }}>
              <MapPin size={14} color="#06B6D4" /> {currentHero.venue}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', padding: '6px 14px', borderRadius: 9999 }}>
              <Clock size={14} color="#F59E0B" /> {currentHero.date}
            </span>
          </div>

          <button onClick={() => onSelectConcert(currentHero.id)} className="btn btn-primary" style={{ padding: '12px 28px', fontSize: 14, fontWeight: 700 }}>
            Beli Tiket Sekarang <ArrowRight size={16} />
          </button>
        </div>

        {/* Hero Slider Dots */}
        <div style={{ position: 'absolute', bottom: 20, right: 32, display: 'flex', gap: 8, zIndex: 10 }}>
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              onClick={() => setActiveSlideIndex(idx)}
              style={{
                width: activeSlideIndex === idx ? 28 : 10,
                height: 10,
                borderRadius: 9999,
                background: activeSlideIndex === idx ? '#3259E8' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>

      {/* 2. Laris Manis (Best Seller Section) */}
      <section style={{ marginBottom: 44 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: 'inherit', display: 'flex', alignItems: 'center', gap: 10 }}>
              🔥 Laris Manis
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary-light)', marginTop: 4 }}>
              Kumpulan event-event laris manis di ArtatixHub yang mungkin kamu sukai
            </p>
          </div>
          <button onClick={() => onNavigate('explore')} className="btn btn-outline" style={{ fontSize: 13, padding: '8px 16px' }}>
            Lihat Semua <ChevronRight size={16} />
          </button>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="shimmer" style={{ height: 340, borderRadius: 20 }} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
            {concerts.slice(0, 4).map((concert) => (
              <ConcertCard
                key={concert.id}
                concert={concert}
                onSelect={onSelectConcert}
                isFavorite={favorites.includes(concert.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>

      {/* 3. Kategori Event */}
      <section style={{ marginBottom: 44 }}>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 16, color: 'inherit' }}>
          Kategori Event
        </h2>

        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8, scrollbarWidth: 'none' }}>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`category-pill ${selectedCategory === cat.name ? 'active' : ''}`}
            >
              <span>{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* 4. Temukan Event Menarik di Kotamu! (City Territory Selector) */}
      <section style={{ marginBottom: 44, background: '#FFFFFF', padding: 24, borderRadius: 20, border: '1px solid var(--border-light)', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <MapPin size={22} color="#152C8C" />
          <h2 style={{ fontSize: 20, fontWeight: 900, color: '#0F172A' }}>
            Temukan Event Menarik di Kotamu!
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`city-pill ${selectedCity === city ? 'active' : ''}`}
            >
              <MapPin size={13} /> {city}
            </button>
          ))}
        </div>
      </section>

      {/* 5. Rekomendasi Event Grid */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: 'inherit' }}>
            Rekomendasi Event
          </h2>
          <span style={{ fontSize: 14, color: 'var(--text-secondary-light)', fontWeight: 600 }}>
            Menampilkan {filteredConcerts.length} Acara
          </span>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="shimmer" style={{ height: 340, borderRadius: 20 }} />
            ))}
          </div>
        ) : filteredConcerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 48, background: '#FFFFFF', borderRadius: 20, border: '1px solid var(--border-light)' }}>
            <Compass size={40} color="#64748B" style={{ marginBottom: 12 }} />
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Belum Ada Acara Ditemukan</h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary-light)', marginBottom: 16 }}>Coba ganti filter kategori atau pilih kota lainnya.</p>
            <button onClick={() => { setSelectedCategory('Semua'); setSelectedCity('Semua Kota'); }} className="btn btn-primary">
              Reset Filter
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
            {filteredConcerts.map((concert) => (
              <ConcertCard
                key={concert.id}
                concert={concert}
                onSelect={onSelectConcert}
                isFavorite={favorites.includes(concert.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>

    </motion.div>
  );
}
