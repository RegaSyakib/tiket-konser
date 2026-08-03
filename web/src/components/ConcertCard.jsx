import React from 'react';
import { Calendar, MapPin, Heart, ArrowRight, Tag } from 'lucide-react';
import { getConcertImageUrl } from '../utils/concertImages';

export default function ConcertCard({ concert, onSelect, isFavorite, onToggleFavorite }) {
  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(concert.min_price || 150000);

  const formattedDate = new Date(concert.event_date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const totalQuota = concert.total_quota || 100;
  const availableQuota = concert.total_available_quota || 20;
  const soldPercent = Math.min(100, Math.round(((totalQuota - availableQuota) / totalQuota) * 100));
  const concertImageUrl = getConcertImageUrl(concert);
  const isFree = concert.min_price === 0;

  return (
    <div 
      className="artatix-card" 
      onClick={() => onSelect(concert.id)}
      style={{ display: 'flex', flexDirection: 'column', position: 'relative', cursor: 'pointer', height: '100%' }}
    >
      
      {/* Poster Media */}
      <div style={{ position: 'relative', height: 210, overflow: 'hidden' }}>
        <img 
          src={concertImageUrl} 
          alt={concert.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        
        {/* Genre / Tag Badge */}
        <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(13, 29, 87, 0.85)', backdropFilter: 'blur(6px)', padding: '4px 12px', borderRadius: 9999, fontSize: 11, fontWeight: 700, color: '#FFFFFF' }}>
          {concert.genre || 'Musik'}
        </div>

        {/* Free or Stock Badge */}
        {isFree ? (
          <div className="badge badge-paid" style={{ position: 'absolute', bottom: 12, left: 12, fontSize: 11, background: '#22C55E', color: '#FFF' }}>
            Gratis
          </div>
        ) : availableQuota < 20 ? (
          <div className="badge badge-low-stock" style={{ position: 'absolute', bottom: 12, left: 12, fontSize: 11 }}>
            Sisa {availableQuota} Tiket!
          </div>
        ) : null}

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => { e.stopPropagation(); if (onToggleFavorite) onToggleFavorite(concert.id); }}
          style={{ position: 'absolute', top: 12, right: 12, width: 34, height: 34, borderRadius: '50%', background: 'rgba(255, 255, 255, 0.85)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
        >
          <Heart size={16} color={isFavorite ? '#EF4444' : '#64748B'} fill={isFavorite ? '#EF4444' : 'none'} />
        </button>
      </div>

      {/* Card Content Body */}
      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10, lineHeight: 1.35, color: 'inherit' }}>
            {concert.title}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--text-secondary-light)', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Calendar size={14} color="#3259E8" />
              <span>{formattedDate} • {concert.event_time ? concert.event_time.substring(0, 5) : '19:00'} WIB</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={14} color="#3259E8" />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{concert.venue_name}, {concert.city_name}</span>
            </div>
          </div>
        </div>

        {/* Bottom Price & CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--border-light)' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary-light)', fontWeight: 600 }}>Mulai dari</div>
            <div style={{ fontSize: 16, fontWeight: 900, color: '#152C8C' }}>{isFree ? 'Gratis' : formattedPrice}</div>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); onSelect(concert.id); }} 
            className="btn btn-primary" 
            style={{ padding: '8px 16px', fontSize: 13, background: '#213FC0', borderRadius: 9999 }}
          >
            Beli Tiket
          </button>
        </div>

      </div>

    </div>
  );
}
