import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { fetchApi } from '../services/api';
import { Clock, ShieldAlert, Tag, Check, User, Mail, Phone, CreditCard, AlertCircle } from 'lucide-react';

export default function CheckoutPage({ checkoutData, onOrderCreated, onNavigate }) {
  const { concert, selectedCategory, quantity, totalPrice: initialSubtotal } = checkoutData || {};

  // Form holders state (one per ticket quantity)
  const [holders, setHolders] = useState(
    Array.from({ length: quantity || 1 }, () => ({
      name: '',
      identity_number: '',
      email: '',
      phone: '',
    }))
  );

  // Promo State
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // 15-Minute Holding Timer State (900 seconds)
  const [holdingSeconds, setHoldingSeconds] = useState(900);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setHoldingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleHolderChange = (index, field, value) => {
    const updated = [...holders];
    updated[index][field] = value;
    setHolders(updated);
  };

  const handleApplyPromo = async () => {
    setPromoError('');
    setPromoSuccess('');
    if (!promoCode.trim()) return;

    try {
      const res = await fetchApi('/promos/validate', {
        method: 'POST',
        body: JSON.stringify({
          code: promoCode,
          total_amount: initialSubtotal,
        }),
      });

      setAppliedPromo(res.data);
      setPromoSuccess(`Voucher ${res.data.code} berhasil dipasang! Hemat Rp ${res.data.calculated_discount.toLocaleString('id-ID')}`);
    } catch (err) {
      setPromoError(err.message || 'Gagal memvalidasi voucher');
      setAppliedPromo(null);
    }
  };

  const calculatedDiscount = appliedPromo ? appliedPromo.calculated_discount : 0;
  const finalTotalAmount = initialSubtotal - calculatedDiscount;

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Validate holder entries
    for (let i = 0; i < holders.length; i++) {
      if (!holders[i].name || !holders[i].identity_number || !holders[i].email || !holders[i].phone) {
        setErrorMsg(`Silakan lengkapi data Pemegang Tiket #${i + 1}`);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const res = await fetchApi('/orders', {
        method: 'POST',
        body: JSON.stringify({
          promo_code: appliedPromo ? appliedPromo.code : undefined,
          items: [
            {
              ticket_category_id: selectedCategory.id,
              quantity: quantity,
              holders: holders,
            },
          ],
        }),
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      if (onOrderCreated) {
        onOrderCreated(res.data);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Gagal membuat pesanan tiket.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!checkoutData) {
    return (
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 24, fontWeight: 800 }}>Sesi Pemesanan Tidak Ditemukan</h2>
        <button onClick={() => onNavigate('explore')} className="btn btn-primary" style={{ marginTop: 16 }}>Kembali ke Katalog</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1040, margin: '0 auto', padding: '24px 24px 64px 24px' }}>
      
      {/* Stepper Progress Header */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginBottom: 32 }}>
        {['1. Pilih Tiket', '2. Data Pemegang', '3. Pembayaran'].map((step, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, fontWeight: idx === 1 ? 800 : 600, color: idx === 1 ? '#152C8C' : '#64748B' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: idx === 1 ? '#213FC0' : '#E2E8F0', color: idx === 1 ? '#FFF' : '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800 }}>
              {idx + 1}
            </div>
            <span>{step}</span>
          </div>
        ))}
      </div>

      {/* 15-Minute Holding Alert Banner */}
      <div 
        style={{ 
          padding: '18px 24px', 
          borderRadius: 16, 
          marginBottom: 28, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          background: '#FFFBEB',
          border: '2px solid #F59E0B',
          boxShadow: '0 4px 15px rgba(245,158,11,0.1)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Clock size={24} color="#D97706" />
          <span style={{ fontSize: 15, fontWeight: 800, color: '#92400E' }}>
            Selesaikan pengisian data dalam waktu reservasi kuota tiket sementara Anda:
          </span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 900, color: '#D97706', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
          {formatTimer(holdingSeconds)}
        </div>
      </div>

      {errorMsg && (
        <div style={{ padding: '14px 20px', borderRadius: 12, background: 'rgba(239,68,68,0.12)', border: '1px solid #EF4444', color: '#DC2626', fontSize: 14, fontWeight: 700, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
          <AlertCircle size={18} /> {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmitOrder} style={{ display: 'grid', gridTemplateColumns: '1fr 370px', gap: 32, alignItems: 'start' }}>
        
        {/* Left Column: Holder Form per Ticket Quantity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {holders.map((holder, idx) => (
            <div key={idx} style={{ padding: 26, borderRadius: 20, background: '#FFFFFF', border: '1px solid var(--border-light)', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10, color: '#152C8C', borderBottom: '1px solid var(--border-light)', paddingBottom: 12 }}>
                <User size={20} color="#213FC0" /> Data Pemegang Tiket #{idx + 1} ({selectedCategory.name})
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                <div>
                  <label style={{ fontSize: 14, fontWeight: 700, color: '#334155', display: 'block', marginBottom: 6 }}>Nama Lengkap Sesuai KTP/Identitas</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    value={holder.name}
                    onChange={(e) => handleHolderChange(idx, 'name', e.target.value)}
                    className="input-field"
                    style={{ fontSize: 14, fontWeight: 600, color: '#0F172A', height: 44 }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 14, fontWeight: 700, color: '#334155', display: 'block', marginBottom: 6 }}>Nomor KTP / SIM / Passport</label>
                  <input
                    type="text"
                    required
                    placeholder="31710..."
                    value={holder.identity_number}
                    onChange={(e) => handleHolderChange(idx, 'identity_number', e.target.value)}
                    className="input-field"
                    style={{ fontSize: 14, fontWeight: 600, color: '#0F172A', height: 44 }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 14, fontWeight: 700, color: '#334155', display: 'block', marginBottom: 6 }}>Alamat Email (E-Ticket)</label>
                  <input
                    type="email"
                    required
                    placeholder="budi@example.com"
                    value={holder.email}
                    onChange={(e) => handleHolderChange(idx, 'email', e.target.value)}
                    className="input-field"
                    style={{ fontSize: 14, fontWeight: 600, color: '#0F172A', height: 44 }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 14, fontWeight: 700, color: '#334155', display: 'block', marginBottom: 6 }}>Nomor HP / WhatsApp Active</label>
                  <input
                    type="tel"
                    required
                    placeholder="081234567890"
                    value={holder.phone}
                    onChange={(e) => handleHolderChange(idx, 'phone', e.target.value)}
                    className="input-field"
                    style={{ fontSize: 14, fontWeight: 600, color: '#0F172A', height: 44 }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Order Summary & Voucher */}
        <div style={{ padding: 24, borderRadius: 20, background: '#FFFFFF', border: '1px solid var(--border-light)', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', position: 'sticky', top: 96 }}>
          <h3 style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid var(--border-light)' }}>
            Ringkasan Pemesanan
          </h3>

          <div style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 900, fontSize: 17, color: '#0F172A', lineHeight: 1.3 }}>{concert.title}</div>
            <div style={{ fontSize: 14, color: '#475569', marginTop: 4, fontWeight: 600 }}>{selectedCategory.name} x {quantity} Tiket</div>
          </div>

          {/* Voucher Promo Section */}
          <div style={{ marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--border-light)' }}>
            <label style={{ fontSize: 14, fontWeight: 700, color: '#334155', display: 'block', marginBottom: 6 }}>Kode Voucher Promo</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                placeholder="CONCERT50"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                className="input-field"
                style={{ textTransform: 'uppercase', fontSize: 14, fontWeight: 700, height: 42 }}
              />
              <button type="button" onClick={handleApplyPromo} className="btn btn-outline" style={{ padding: '0 16px', fontSize: 13, fontWeight: 700 }}>Gunakan</button>
            </div>
            {promoSuccess && <div style={{ fontSize: 13, color: '#16A34A', marginTop: 6, fontWeight: 700 }}>{promoSuccess}</div>}
            {promoError && <div style={{ fontSize: 13, color: '#DC2626', marginTop: 6, fontWeight: 700 }}>{promoError}</div>}
          </div>

          {/* Cost Breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, color: '#334155', marginBottom: 20, fontWeight: 600 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal Tiket ({quantity}x)</span>
              <span style={{ color: '#0F172A', fontWeight: 800 }}>Rp {initialSubtotal.toLocaleString('id-ID')}</span>
            </div>
            {appliedPromo && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16A34A' }}>
                <span>Diskon Voucher ({appliedPromo.code})</span>
                <span style={{ fontWeight: 800 }}>- Rp {calculatedDiscount.toLocaleString('id-ID')}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Biaya Layanan Admin</span>
              <span style={{ color: '#16A34A', fontWeight: 800 }}>GRATIS</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: '1px solid var(--border-light)', marginBottom: 24 }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#0F172A' }}>Total Pembayaran</span>
            <span style={{ fontSize: 24, fontWeight: 900, color: '#152C8C' }}>
              Rp {finalTotalAmount.toLocaleString('id-ID')}
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary"
            style={{ width: '100%', padding: '16px', fontSize: 16, fontWeight: 800, justifyContent: 'center', background: '#213FC0', borderRadius: 9999 }}
          >
            {isSubmitting ? 'Memproses Reservasi...' : 'Lanjut ke Pembayaran Bank'}
          </button>
        </div>

      </form>

    </div>
  );
}
