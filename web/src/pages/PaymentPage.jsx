import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { fetchApi } from '../services/api';
import { CreditCard, CheckCircle2, ArrowRight, ExternalLink, ShieldCheck, QrCode, Zap, RefreshCw } from 'lucide-react';

export default function PaymentPage({ orderData, onPaymentUploaded, onNavigate }) {
  const { id: orderId, order_number, total_amount, doku_payment_url, holding_expires_at } = orderData || {};

  const [isAutoVerifying, setIsAutoVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [autoApproveSuccessMsg, setAutoApproveSuccessMsg] = useState('');

  const defaultDokuUrl = doku_payment_url || `https://checkout-sandbox.doku.com/payment/page?invoice=${order_number}`;

  // Instant DOKU Auto-Approve Verification Handler
  const handleAutoVerifyDoku = async () => {
    setErrorMsg('');
    setAutoApproveSuccessMsg('');
    setIsAutoVerifying(true);

    try {
      const res = await fetchApi(`/orders/${orderId}/verify-doku`, {
        method: 'POST',
      });

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
      });

      setAutoApproveSuccessMsg('Pembayaran DOKU Berhasil Diverifikasi Otomatis! E-Ticket Anda Telah Diterbitkan. 🎉');
      
      setTimeout(() => {
        if (onPaymentUploaded) {
          onPaymentUploaded(res.data);
        } else if (onNavigate) {
          onNavigate('history');
        }
      }, 1500);
    } catch (err) {
      setErrorMsg(err.message || 'Gagal memverifikasi pembayaran DOKU otomatis.');
    } finally {
      setIsAutoVerifying(false);
    }
  };

  if (!orderData) {
    return (
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 24, fontWeight: 800 }}>Order Tidak Ditemukan</h2>
        <button onClick={() => onNavigate('history')} className="btn btn-primary" style={{ marginTop: 16 }}>Lihat Riwayat Order</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 840, margin: '0 auto', padding: '24px 24px 64px 24px' }}>
      
      {/* Header Info */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#152C8C', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', boxShadow: '0 4px 16px rgba(21,44,140,0.3)' }}>
          <CreditCard size={30} color="#FFFFFF" />
        </div>
        <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 8, color: 'inherit' }}>
          Pembayaran Order #{order_number}
        </h1>
        <p style={{ color: 'var(--text-secondary-light)', fontSize: 16, fontWeight: 600 }}>
          Selesaikan pembayaran menggunakan DOKU Payment Gateway (Auto-Approve Instan).
        </p>
      </div>

      {autoApproveSuccessMsg && (
        <div style={{ padding: '16px 20px', borderRadius: 16, background: '#DCFCE7', border: '2px solid #22C55E', color: '#15803D', fontSize: 15, fontWeight: 800, marginBottom: 28, display: 'flex', alignItems: 'center', gap: 10 }}>
          <CheckCircle2 size={24} color="#16A34A" /> {autoApproveSuccessMsg}
        </div>
      )}

      {errorMsg && (
        <div style={{ padding: '14px 18px', borderRadius: 12, background: 'rgba(239,68,68,0.12)', border: '1px solid #EF4444', color: '#DC2626', fontSize: 14, fontWeight: 700, marginBottom: 24 }}>
          {errorMsg}
        </div>
      )}

      {/* Amount Card */}
      <div style={{ padding: 28, borderRadius: 20, textAlign: 'center', marginBottom: 32, background: '#FFFFFF', border: '2px solid #213FC0', boxShadow: '0 8px 25px rgba(33,63,192,0.1)' }}>
        <div style={{ fontSize: 14, color: '#475569', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.05em' }}>Total Tagihan Pembayaran</div>
        <div style={{ fontSize: 40, fontWeight: 900, color: '#152C8C', margin: '10px 0' }}>
          Rp {Number(total_amount).toLocaleString('id-ID')}
        </div>
        <p style={{ fontSize: 13, color: '#D97706', fontWeight: 700 }}>
          ⚡ Pembayaran via DOKU Sandbox akan otomatis menyetujui transaksi dan menerbitkan E-Ticket secara instan!
        </p>
      </div>

      {/* 🌟 DOKU PAYMENT GATEWAY BOX */}
      <div style={{ padding: 32, borderRadius: 24, background: 'linear-gradient(135deg, #152C8C 0%, #213FC0 100%)', color: '#FFFFFF', boxShadow: '0 12px 30px rgba(21,44,140,0.25)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ background: '#3259E8', padding: '6px 14px', borderRadius: 9999, fontSize: 12, fontWeight: 900, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Zap size={14} color="#F59E0B" /> DOKU PAYMENT GATEWAY (SANDBOX)
            </div>
            <span style={{ fontSize: 12, background: '#22C55E', color: '#FFF', padding: '4px 12px', borderRadius: 9999, fontWeight: 800 }}>
              VERIFIKASI OTOMATIS
            </span>
          </div>
          <ShieldCheck size={26} color="#22C55E" />
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 8, color: '#FFFFFF' }}>
          Bayar & Verifikasi Otomatis via DOKU
        </h2>
        <p style={{ fontSize: 14, color: '#E2E8F0', marginBottom: 20, lineHeight: 1.6 }}>
          Mendukung QRIS (GoPay, OVO, ShopeePay, DANA), Virtual Account (BCA, Mandiri, BRI, BNI, Permata), & Kartu Kredit. Transaksi langsung terverifikasi otomatis LUNAS!
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
          {['QRIS Instant', 'BCA Virtual Account', 'Mandiri VA', 'BRI VA', 'BNI VA', 'Credit Card', 'ShopeePay', 'OVO'].map((method) => (
            <span key={method} style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', padding: '6px 14px', borderRadius: 9999, fontSize: 12, fontWeight: 700 }}>
              {method}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* 1. Open DOKU Link */}
          <a
            href={defaultDokuUrl}
            target="_blank"
            rel="noreferrer"
            className="btn"
            style={{ width: '100%', padding: '16px', fontSize: 16, fontWeight: 900, background: '#3259E8', color: '#FFFFFF', justifyContent: 'center', borderRadius: 9999, boxShadow: '0 6px 20px rgba(0,0,0,0.2)', textDecoration: 'none' }}
          >
            1. Buka Halaman Pembayaran DOKU Gateway <ExternalLink size={18} />
          </a>

          {/* 2. Instant Auto-Approve Verification Button */}
          <button
            type="button"
            disabled={isAutoVerifying}
            onClick={handleAutoVerifyDoku}
            className="btn"
            style={{ width: '100%', padding: '16px', fontSize: 16, fontWeight: 900, background: '#22C55E', color: '#FFFFFF', justifyContent: 'center', borderRadius: 9999, boxShadow: '0 6px 20px rgba(34,197,94,0.3)', border: 'none' }}
          >
            {isAutoVerifying ? (
              <>
                <RefreshCw size={18} className="animate-spin" /> Memproses Verifikasi Otomatis DOKU...
              </>
            ) : (
              <>
                <Zap size={18} fill="#FFF" /> 2. Cek & Verifikasi Pembayaran DOKU Otomatis (Auto-Approve Instan)
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
