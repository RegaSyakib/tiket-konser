import React, { useEffect, useState } from 'react';
import { fetchApi } from '../services/api';
import { Ticket, Calendar, Clock, QrCode, Upload, CheckCircle2, AlertCircle, X, Download, Zap } from 'lucide-react';

export default function HistoryPage({ onUploadPayment, onNavigate }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  
  // Selected Order for E-Ticket Modal View
  const [selectedTicketOrder, setSelectedTicketOrder] = useState(null);

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      try {
        const endpoint = statusFilter === 'ALL' ? '/orders' : `/orders?status=${statusFilter}`;
        const res = await fetchApi(endpoint);
        setOrders(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, [statusFilter]);

  const handleOpenETicket = async (orderId) => {
    try {
      const res = await fetchApi(`/orders/${orderId}`);
      setSelectedTicketOrder(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PAID':
        return <span className="badge badge-paid">PAID / VERIFIED</span>;
      case 'PENDING_VERIFICATION':
        return <span className="badge badge-pending">PENDING VERIFIKASI</span>;
      case 'PENDING_PAYMENT':
        return <span className="badge badge-pending">MENUNGGU PEMBAYARAN</span>;
      case 'REJECTED':
        return <span className="badge badge-rejected">DIBATALKAN / REJECTED</span>;
      default:
        return <span className="badge badge-pending">{status}</span>;
    }
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px 64px 24px' }}>
      
      {/* Page Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: '#F8FAFC' }}>
          Riwayat Pemesanan Tiket
        </h1>
        <p style={{ color: 'var(--text-secondary-dark)', fontSize: 15 }}>
          Pantau status verifikasi pembayaran dan akses E-Ticket ber-QR Code Anda di sini.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 28, overflowX: 'auto' }}>
        {[
          { id: 'ALL', label: 'Semua Order' },
          { id: 'PENDING_PAYMENT', label: 'Menunggu Pembayaran' },
          { id: 'PENDING_VERIFICATION', label: 'Pending Verifikasi' },
          { id: 'PAID', label: 'Berhasil (Paid)' },
          { id: 'REJECTED', label: 'Dibatalkan' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setStatusFilter(tab.id)}
            style={{
              padding: '8px 18px',
              borderRadius: 9999,
              fontSize: 13,
              fontWeight: 600,
              background: statusFilter === tab.id ? '#7C3AED' : 'rgba(30,41,59,0.7)',
              color: '#FFFFFF',
              border: statusFilter === tab.id ? 'none' : '1px solid var(--border-dark)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[1, 2, 3].map((n) => (
            <div key={n} className="shimmer" style={{ height: 160, borderRadius: 16 }} />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="glass-panel" style={{ padding: 60, textAlign: 'center', borderRadius: 20 }}>
          <Ticket size={48} color="#64748B" style={{ marginBottom: 16 }} />
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Belum Ada Transaksi Tiket</h3>
          <p style={{ color: 'var(--text-secondary-dark)', fontSize: 14, marginBottom: 24 }}>
            Anda belum memiliki riwayat pemesanan tiket konser.
          </p>
          <button onClick={() => onNavigate('explore')} className="btn btn-primary">
            Jelajahi Konser Sekarang
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {orders.map((order) => (
            <div key={order.id} className="glass-panel" style={{ padding: 24, borderRadius: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
              
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: '#7C3AED' }}>#{order.order_number}</span>
                  {getStatusBadge(order.status)}
                </div>
                <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 12 }}>
                  Tanggal Transaksi: {new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </div>

                <div style={{ fontSize: 15, fontWeight: 700, color: '#F8FAFC' }}>
                  Total Pembayaran: Rp {Number(order.total_amount).toLocaleString('id-ID')} ({order.total_ticket_count} Tiket)
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {(order.status === 'PENDING_PAYMENT' || order.status === 'PENDING_VERIFICATION') && (
                  <>
                    <button
                      onClick={async () => {
                        try {
                          await fetchApi(`/orders/${order.id}/verify-doku`, { method: 'POST' });
                          const res = await fetchApi('/orders');
                          setOrders(res.data || []);
                        } catch (e) {
                          alert(e.message);
                        }
                      }}
                      className="btn"
                      style={{ fontSize: 13, padding: '10px 16px', background: '#22C55E', color: '#FFF', borderRadius: 9999, fontWeight: 700 }}
                    >
                      <Zap size={15} fill="#FFF" /> Auto-Approve DOKU
                    </button>

                    <button
                      onClick={() => onUploadPayment(order)}
                      className="btn btn-outline"
                      style={{ fontSize: 13, padding: '10px 16px', borderRadius: 9999, fontWeight: 700, borderColor: '#213FC0', color: '#213FC0' }}
                    >
                      <CreditCard size={15} /> Bayar via DOKU
                    </button>
                  </>
                )}

                {order.status === 'PAID' && (
                  <button
                    onClick={() => handleOpenETicket(order.id)}
                    className="btn btn-primary"
                    style={{ fontSize: 13, padding: '10px 18px', background: '#213FC0', borderRadius: 9999 }}
                  >
                    <QrCode size={16} /> Tampilkan E-Ticket QR
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>
      )}

      {/* E-Ticket QR Modal View */}
      {selectedTicketOrder && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: 540, padding: 32, borderRadius: 24, position: 'relative', background: '#FFFFFF', color: '#0F172A' }}>
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedTicketOrder(null)}
              style={{ position: 'absolute', top: 20, right: 20, background: '#F1F5F9', border: 'none', width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <X size={18} color="#0F172A" />
            </button>

            {/* Modal Header */}
            <div style={{ textAlign: 'center', marginBottom: 24, paddingBottom: 16, borderBottom: '2px dashed #E2E8F0' }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#7C3AED', textTransform: 'uppercase' }}>Official E-Ticket ConcertHub</span>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', marginTop: 4 }}>
                {selectedTicketOrder.items[0]?.concert_title}
              </h2>
              <div style={{ fontSize: 13, color: '#64748B', marginTop: 4 }}>
                Order #{selectedTicketOrder.order_number}
              </div>
            </div>

            {/* QR Ticket Cards List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxHeight: 400, overflowY: 'auto' }}>
              {selectedTicketOrder.items.map((item) =>
                item.holders?.map((holder, idx) => (
                  <div key={idx} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 16, padding: 20, textAlign: 'center' }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>{holder.holder_name}</div>
                    <div style={{ fontSize: 12, color: '#64748B', marginBottom: 12 }}>Kategori: {item.category_name}</div>

                    {/* QR Code Barcode Representation */}
                    <div style={{ background: '#FFFFFF', padding: 16, borderRadius: 12, display: 'inline-block', border: '1px solid #CBD5E1', marginBottom: 12 }}>
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(holder.ticket_code)}`}
                        alt="E-Ticket QR Code"
                        style={{ width: 160, height: 160, display: 'block' }}
                      />
                    </div>

                    <div style={{ fontSize: 13, fontWeight: 800, fontFamily: 'monospace', color: '#7C3AED', letterSpacing: '0.05em' }}>
                      {holder.ticket_code}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div style={{ marginTop: 24, textAlign: 'center', fontSize: 12, color: '#64748B' }}>
              Tunjukkan QR Code ini pada petugas gate di venue konser untuk dipindai.
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
