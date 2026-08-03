import React, { useEffect, useState } from 'react';
import { fetchApi } from '../services/api';
import { Calendar, MapPin, Clock, Share2, Heart, ShieldCheck, Ticket, ChevronDown, ChevronUp, AlertCircle, Plus, Minus, ArrowRight } from 'lucide-react';
import { getConcertImageUrl } from '../utils/concertImages';

export default function ConcertDetailPage({ concertId, onProceedToCheckout, onNavigate }) {
  const [concert, setConcert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  
  // Ticket selection state
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  useEffect(() => {
    async function loadDetail() {
      setLoading(true);
      try {
        const res = await fetchApi(`/concerts/${concertId}`);
        setConcert(res.data);
        if (res.data?.ticket_categories?.length > 0) {
          setSelectedCategoryId(res.data.ticket_categories[0].id);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadDetail();
  }, [concertId]);

  if (loading) {
    return (
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div className="shimmer" style={{ height: 350, borderRadius: 24, marginBottom: 32 }} />
      </div>
    );
  }

  if (!concert) {
    return (
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px', textAlign: 'center' }}>
        <h2>Konser Tidak Ditemukan</h2>
        <button onClick={() => onNavigate('explore')} className="btn btn-primary" style={{ marginTop: 16 }}>Kembali ke Katalog</button>
      </div>
    );
  }

  const selectedCategory = concert.ticket_categories?.find((tc) => tc.id === selectedCategoryId) || concert.ticket_categories?.[0];
  const totalPrice = (selectedCategory?.price || 0) * quantity;

  const formattedTotalPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(totalPrice);

  const formattedEventDate = new Date(concert.event_date).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const faqs = [
    { q: 'Berapa batas usia minimum penonton?', a: 'Pengunjung berusia di bawah 15 tahun wajib didampingi oleh orang tua atau wali dewasa.' },
    { q: 'Kapan gate venue dibuka?', a: 'Open gate dimulai pukul 15:00 WIB. Pertunjukan utama dimulai sesuai jam pada tiket.' },
    { q: 'Bagaimana prosedur penukaran wristband?', a: 'Penukaran E-Ticket menjadi wristband fisik dilakukan di venue pada H-1 atau hari-H dengan menunjukkan E-Ticket QR Code & KTP/SIM.' },
    { q: 'Apakah tiket dapat dipindahtangankan?', a: 'Tiket dapat dipindahtangankan dengan melampirkan Surat Kuasa bermeterai dan fotokopi KTP pembeli asli.' },
  ];

  const handleCheckoutClick = () => {
    if (!selectedCategory) return;
    onProceedToCheckout({
      concert,
      selectedCategory,
      quantity,
      totalPrice,
    });
  };

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px 64px 24px' }}>
      
      {/* 1. Hero Banner */}
      <div 
        style={{ 
          position: 'relative', 
          height: 380, 
          borderRadius: 24, 
          overflow: 'hidden', 
          marginBottom: 36,
          background: `url(${getConcertImageUrl(concert)}) center/cover`
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, rgba(15,23,42,0.95) 100%)' }} />

        <div style={{ position: 'absolute', bottom: 32, left: 32, right: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div style={{ display: 'inline-flex', gap: 8, padding: '4px 12px', background: '#7C3AED', color: '#FFF', borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
              {concert.genre}
            </div>
            <h1 style={{ fontSize: 36, fontWeight: 800, color: '#FFFFFF', marginBottom: 12, lineHeight: 1.2 }}>
              {concert.title}
            </h1>
            <div style={{ display: 'flex', gap: 20, fontSize: 14, color: '#CBD5E1', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Calendar size={16} color="#7C3AED" /> {formattedEventDate}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Clock size={16} color="#06B6D4" /> {concert.event_time ? concert.event_time.substring(0, 5) : '19:00'} WIB</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><MapPin size={16} color="#22C55E" /> {concert.venue_name}, {concert.city_name}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-outline" style={{ padding: 12, borderRadius: '50%' }}><Share2 size={18} /></button>
            <button className="btn btn-outline" style={{ padding: 12, borderRadius: '50%' }}><Heart size={18} /></button>
          </div>
        </div>
      </div>

      {/* 2. Content Layout: Left (Info & Tabs) + Right (Sticky Ticket Booking Card) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 36, alignItems: 'start' }}>
        
        {/* Left Column: Detail & Tabs */}
        <div>
          {/* Tab Controls */}
          <div style={{ display: 'flex', gap: 16, borderBottom: '1px solid var(--border-dark)', marginBottom: 24, paddingBottom: 12 }}>
            {[
              { id: 'description', label: 'Deskripsi Event' },
              { id: 'artists', label: 'Line-Up Artis' },
              { id: 'venue', label: 'Peta & Lokasi Venue' },
              { id: 'faq', label: 'FAQ & Syarat Ketentuan' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 15,
                  fontWeight: activeTab === tab.id ? 700 : 500,
                  color: activeTab === tab.id ? '#7C3AED' : '#94A3B8',
                  borderBottom: activeTab === tab.id ? '2px solid #7C3AED' : 'none',
                  paddingBottom: 12,
                  marginBottom: -13,
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content 1: Description */}
          {activeTab === 'description' && (
            <div className="glass-panel" style={{ padding: 28, borderRadius: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Tentang Konser</h3>
              <p style={{ fontSize: 15, color: '#CBD5E1', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                {concert.description}
              </p>
            </div>
          )}

          {/* Tab Content 2: Artists */}
          {activeTab === 'artists' && (
            <div className="glass-panel" style={{ padding: 28, borderRadius: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Line-Up Performer</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 }}>
                {concert.artists?.map((artist) => (
                  <div key={artist.id} style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border-dark)', borderRadius: 16, padding: 16, textAlign: 'center' }}>
                    <div style={{ width: 80, height: 80, borderRadius: '50%', overflow: 'hidden', margin: '0 auto 12px auto' }}>
                      <img src={artist.photo_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80'} alt={artist.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h4 style={{ fontSize: 16, fontWeight: 700, color: '#F8FAFC' }}>{artist.name}</h4>
                    <p style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>{artist.bio || 'Main Stage Performer'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab Content 3: Venue & Map */}
          {activeTab === 'venue' && (
            <div className="glass-panel" style={{ padding: 28, borderRadius: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{concert.venue_name}</h3>
              <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 20 }}>{concert.venue_address}, {concert.city_name}</p>

              {/* Google Maps Embed Frame */}
              <div style={{ borderRadius: 16, overflow: 'hidden', height: 300, border: '1px solid var(--border-dark)', marginBottom: 16 }}>
                <iframe
                  title="Google Maps Venue"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(concert.venue_name + ' ' + concert.city_name)}&output=embed`}
                  allowFullScreen
                />
              </div>

              <a
                href={concert.google_maps_embed || `https://maps.google.com/?q=${encodeURIComponent(concert.venue_name)}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                style={{ fontSize: 13 }}
              >
                Buka Petunjuk Arah di Google Maps
              </a>
            </div>
          )}

          {/* Tab Content 4: FAQ */}
          {activeTab === 'faq' && (
            <div className="glass-panel" style={{ padding: 28, borderRadius: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Pertanyaan Umum (FAQ)</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {faqs.map((item, idx) => (
                  <div key={idx} style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border-dark)', borderRadius: 14, padding: 16, cursor: 'pointer' }} onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600, fontSize: 15 }}>
                      <span>{item.q}</span>
                      {openFaqIdx === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                    {openFaqIdx === idx && (
                      <p style={{ marginTop: 10, fontSize: 14, color: '#94A3B8', lineHeight: 1.5 }}>{item.a}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Sticky Ticket Booking Card */}
        <div className="glass-panel" style={{ position: 'sticky', top: 96, padding: 24, borderRadius: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--border-dark)' }}>
            <Ticket size={22} color="#7C3AED" />
            <h3 style={{ fontSize: 18, fontWeight: 700 }}>Pilih Kategori Tiket</h3>
          </div>

          {/* Ticket Category Selector List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
            {concert.ticket_categories?.map((cat) => {
              const isSelected = cat.id === selectedCategoryId;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    border: isSelected ? '2px solid #7C3AED' : '1px solid var(--border-dark)',
                    background: isSelected ? 'rgba(124, 58, 237, 0.15)' : 'rgba(15, 23, 42, 0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, fontSize: 15, color: '#F8FAFC' }}>{cat.name}</span>
                    <span style={{ fontWeight: 800, fontSize: 16, color: '#7C3AED' }}>
                      Rp {Number(cat.price).toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8' }}>
                    <span>Kategori: {cat.type}</span>
                    <span style={{ color: cat.available_quota < 15 ? '#EF4444' : '#22C55E', fontWeight: 600 }}>
                      {cat.available_quota < 15 ? `Low Stock: Sisa ${cat.available_quota}` : `Tersedia: ${cat.available_quota}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quantity Selector */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, padding: '12px 16px', background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border-dark)', borderRadius: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Jumlah Tiket (Maks 5)</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.1)', border: 'none', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Minus size={14} />
              </button>
              <span style={{ fontSize: 16, fontWeight: 800, width: 20, textAlign: 'center' }}>{quantity}</span>
              <button
                disabled={quantity >= 5 || quantity >= (selectedCategory?.available_quota || 0)}
                onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                style={{ width: 32, height: 32, borderRadius: 8, background: '#7C3AED', border: 'none', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Total Summary & CTA */}
          <div style={{ marginBottom: 20, paddingTop: 16, borderTop: '1px solid var(--border-dark)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#94A3B8', marginBottom: 4 }}>
              <span>Total Estimasi Pembayaran</span>
              <span>{quantity} x Tiket</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#7C3AED' }}>
              {formattedTotalPrice}
            </div>
          </div>

          <button
            onClick={handleCheckoutClick}
            disabled={!concert.is_sales_open || selectedCategory?.available_quota <= 0}
            className="btn btn-primary"
            style={{ 
              width: '100%', 
              padding: '14px', 
              fontSize: 16, 
              justifyContent: 'center',
              opacity: (!concert.is_sales_open || selectedCategory?.available_quota <= 0) ? 0.6 : 1,
              cursor: (!concert.is_sales_open || selectedCategory?.available_quota <= 0) ? 'not-allowed' : 'pointer'
            }}
          >
            {!concert.is_sales_open 
              ? 'Penjualan Tiket Ditutup' 
              : (selectedCategory?.available_quota <= 0 ? 'Tiket Sold Out' : 'Beli Tiket Sekarang')} <ArrowRight size={18} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94A3B8', justifyContent: 'center', marginTop: 12 }}>
            <ShieldCheck size={14} color="#22C55E" /> Jaminan 100% Tiket Resmi Ber-QR Code
          </div>
        </div>

      </div>

    </div>
  );
}
