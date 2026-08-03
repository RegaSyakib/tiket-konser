import React, { useEffect, useState } from 'react';
import { fetchApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, Users, Music, MapPin, Ticket, Tag, CheckSquare, 
  BarChart3, Plus, Check, X, Shield, Eye, AlertCircle, RefreshCw, 
  ArrowLeft, TrendingUp, DollarSign, Activity, Bell, Search, LogOut,
  Edit, Trash2, Pencil, Lock, Unlock, Settings, MessageSquare, Send,
  MessageCircle, Clock, UserCheck, CheckCircle2
} from 'lucide-react';

export function EfferdDashboard2({ onNavigate }) {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [summary, setSummary] = useState(null);
  const [analytics, setAnalytics] = useState(null);

  // Lists
  const [usersList, setUsersList] = useState([]);
  const [orders, setOrders] = useState([]);
  const [concerts, setConcerts] = useState([]);
  const [artists, setArtists] = useState([]);
  const [venues, setVenues] = useState([]);
  const [cities, setCities] = useState([]);
  const [promos, setPromos] = useState([]);

  // Verify Order Modal & Actions
  const [selectedOrderForVerify, setSelectedOrderForVerify] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [loadingAction, setLoadingAction] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState('');
  const [actionErrorMsg, setActionErrorMsg] = useState('');

  // CS Chat Support States
  const [chatThreads, setChatThreads] = useState([]);
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [adminReplyText, setAdminReplyText] = useState('');
  const [chatSearch, setChatSearch] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  // ---------------------------------------------------------------------------
  // CRUD MODAL STATES
  // ---------------------------------------------------------------------------
  
  // 1. Concert Modal State
  const [concertModalOpen, setConcertModalOpen] = useState(false);
  const [editingConcert, setEditingConcert] = useState(null);
  const [concertForm, setConcertForm] = useState({
    title: '',
    venue_id: '',
    description: '',
    genre: 'Pop',
    banner_url: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80',
    event_date: '2026-11-20',
    event_time: '19:00:00',
    status: 'PUBLISHED',
    is_sales_open: true,
  });

  // 2. Ticket Category Modal & State
  const [selectedConcertForTickets, setSelectedConcertForTickets] = useState(null);
  const [ticketsList, setTicketsList] = useState([]);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [ticketForm, setTicketForm] = useState({
    name: '',
    description: '',
    price: 350000,
    total_quota: 500,
    type: 'FESTIVAL',
  });

  // 3. Artist Modal State
  const [artistModalOpen, setArtistModalOpen] = useState(false);
  const [editingArtist, setEditingArtist] = useState(null);
  const [artistForm, setArtistForm] = useState({
    name: '',
    bio: '',
    photo_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
  });

  // 4. Venue Modal State
  const [venueModalOpen, setVenueModalOpen] = useState(false);
  const [editingVenue, setEditingVenue] = useState(null);
  const [venueForm, setVenueForm] = useState({
    name: '',
    city_id: '',
    address: '',
    capacity: 5000,
  });

  // 5. Promo Modal State
  const [promoModalOpen, setPromoModalOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState(null);
  const [promoForm, setPromoForm] = useState({
    code: '',
    discount_type: 'NOMINAL',
    discount_value: 50000,
    min_purchase: 250000,
    max_discount: 100000,
    quota: 100,
    valid_until: '2026-12-31 23:59:59',
    is_active: true,
  });

  const salesTrendData = [
    { day: 'Senin', amount: 1500000, height: '40%' },
    { day: 'Selasa', amount: 3200000, height: '65%' },
    { day: 'Rabu', amount: 2800000, height: '55%' },
    { day: 'Kamis', amount: 4500000, height: '80%' },
    { day: 'Jumat', amount: 9850000, height: '100%' },
  ];

  const categoryDistribution = [
    { name: 'VIP Front Row Seated', count: 45, percentage: '75%', color: '#7C3AED' },
    { name: 'CAT 1 Standing Front', count: 80, percentage: '90%', color: '#06B6D4' },
    { name: 'Festival Regular', count: 120, percentage: '100%', color: '#22C55E' },
  ];

  useEffect(() => {
    loadOverview();
    loadCities();
    loadVenues();
    loadConcerts();
  }, []);

  useEffect(() => {
    if (activeTab === 'users') loadUsers();
    if (activeTab === 'orders') loadOrders();
    if (activeTab === 'concerts') loadConcerts();
    if (activeTab === 'tickets') loadConcerts();
    if (activeTab === 'artists') loadArtists();
    if (activeTab === 'venues') loadVenues();
    if (activeTab === 'promos') loadPromos();
    if (activeTab === 'chat') {
      loadChatThreads();
    }
  }, [activeTab]);

  useEffect(() => {
    if (selectedConcertForTickets) {
      loadTicketsForConcert(selectedConcertForTickets.id);
    }
  }, [selectedConcertForTickets]);

  useEffect(() => {
    loadChatThreads();
    const interval = setInterval(() => {
      loadChatThreads();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const showNotification = (msg, isError = false) => {
    if (isError) {
      setActionErrorMsg(msg);
      setTimeout(() => setActionErrorMsg(''), 4000);
    } else {
      setActionSuccessMsg(msg);
      setTimeout(() => setActionSuccessMsg(''), 4000);
    }
  };

  async function loadOverview() {
    try {
      const res = await fetchApi('/admin/dashboard');
      setSummary(res.data);
      const analyticsRes = await fetchApi('/admin/analytics');
      setAnalytics(analyticsRes.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function loadCities() {
    try {
      const res = await fetchApi('/cities');
      setCities(res.data || []);
    } catch (err) { console.error(err); }
  }

  async function loadUsers() {
    try {
      const res = await fetchApi('/admin/users');
      setUsersList(res.data || []);
    } catch (err) { console.error(err); }
  }

  async function loadOrders() {
    try {
      const res = await fetchApi('/orders');
      setOrders(res.data || []);
    } catch (err) { console.error(err); }
  }

  async function loadConcerts() {
    try {
      const res = await fetchApi('/concerts?status=ALL&limit=50');
      const list = res.data || [];
      setConcerts(list);
      if (!selectedConcertForTickets && list.length > 0) {
        setSelectedConcertForTickets(list[0]);
      }
    } catch (err) { console.error(err); }
  }

  async function loadTicketsForConcert(concertId) {
    try {
      const res = await fetchApi(`/concerts/${concertId}/tickets`);
      setTicketsList(res.data || []);
    } catch (err) {
      console.error(err);
      setTicketsList([]);
    }
  }

  async function loadArtists() {
    try {
      const res = await fetchApi('/artists');
      setArtists(res.data || []);
    } catch (err) { console.error(err); }
  }

  async function loadVenues() {
    try {
      const res = await fetchApi('/venues');
      setVenues(res.data || []);
    } catch (err) { console.error(err); }
  }

  async function loadPromos() {
    try {
      const res = await fetchApi('/promos');
      setPromos(res.data || []);
    } catch (err) { console.error(err); }
  }

  async function loadChatThreads() {
    try {
      const res = await fetchApi('/chat');
      const threads = res.data || [];
      setChatThreads(threads);
      if (!selectedChatUser && threads.length > 0) {
        setSelectedChatUser(threads[0]);
      }
    } catch (err) { console.error(err); }
  }

  async function loadConversation(userId) {
    if (!userId) return;
    try {
      const res = await fetchApi(`/chat?user_id=${userId}`);
      setChatMessages(res.data || []);
      await fetchApi(`/chat/read?user_id=${userId}`, { method: 'PATCH' });
    } catch (err) { console.error(err); }
  }

  const handleSendAdminReply = async (e) => {
    e.preventDefault();
    if (!selectedChatUser || !adminReplyText.trim() || sendingReply) return;
    setSendingReply(true);
    try {
      const text = adminReplyText.trim();
      setAdminReplyText('');

      await fetchApi('/chat', {
        method: 'POST',
        body: JSON.stringify({
          user_id: selectedChatUser.user_id,
          message: text,
        }),
      });

      loadConversation(selectedChatUser.user_id);
      loadChatThreads();
    } catch (err) {
      showNotification(err.message || 'Gagal mengirim balasan chat', true);
    } finally {
      setSendingReply(false);
    }
  };

  const handleVerifyOrder = async (orderId, status) => {
    setLoadingAction(true);
    try {
      await fetchApi(`/orders/${orderId}/verify`, {
        method: 'POST',
        body: JSON.stringify({
          status,
          rejection_reason: status === 'REJECTED' ? rejectionReason : undefined,
        }),
      });

      setSelectedOrderForVerify(null);
      setRejectionReason('');
      showNotification(`Order #${orderId} berhasil di-${status.toLowerCase()}`);
      loadOrders();
      loadOverview();
    } catch (err) {
      showNotification(err.message || 'Gagal memverifikasi order', true);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleToggleUserRole = async (userId, currentRole) => {
    const newRole = currentRole === 'ADMIN' ? 'CUSTOMER' : 'ADMIN';
    if (!window.confirm(`Ubah role user ID #${userId} menjadi ${newRole}?`)) return;

    try {
      await fetchApi(`/admin/users/${userId}`, {
        method: 'PATCH',
        body: JSON.stringify({ role: newRole }),
      });
      loadUsers();
      showNotification(`Role user #${userId} berhasil diubah menjadi ${newRole}`);
    } catch (err) {
      showNotification(err.message || 'Gagal merubah role user', true);
    }
  };

  const handleToggleSales = async (concertId, currentSalesState) => {
    try {
      await fetchApi(`/concerts/${concertId}/toggle-sales`, {
        method: 'PATCH',
        body: JSON.stringify({ is_sales_open: !currentSalesState }),
      });
      loadConcerts();
      if (selectedConcertForTickets && selectedConcertForTickets.id === concertId) {
        setSelectedConcertForTickets({ ...selectedConcertForTickets, is_sales_open: !currentSalesState });
      }
      showNotification(`Penjualan tiket untuk konser #${concertId} berhasil di-${!currentSalesState ? 'buka' : 'tutup'}.`);
    } catch (err) {
      showNotification(err.message || 'Gagal mengubah status penjualan', true);
    }
  };

  // ---------------------------------------------------------------------------
  // CONCERT CRUD HANDLERS
  // ---------------------------------------------------------------------------
  const handleOpenConcertModal = (concert = null) => {
    if (concert) {
      setEditingConcert(concert);
      setConcertForm({
        title: concert.title || '',
        venue_id: concert.venue_id || (venues[0]?.id || 1),
        description: concert.description || '',
        genre: concert.genre || 'Pop',
        banner_url: concert.banner_url || '',
        event_date: concert.event_date ? concert.event_date.substring(0, 10) : '2026-11-20',
        event_time: concert.event_time ? concert.event_time.substring(0, 8) : '19:00:00',
        status: concert.status || 'PUBLISHED',
        is_sales_open: concert.is_sales_open ?? true,
      });
    } else {
      setEditingConcert(null);
      setConcertForm({
        title: '',
        venue_id: venues[0]?.id || 1,
        description: 'Pertunjukan musik spesial live concert menghadirkan tata cahaya dan sound system spektakuler.',
        genre: 'Pop',
        banner_url: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80',
        event_date: '2026-11-20',
        event_time: '19:00:00',
        status: 'PUBLISHED',
        is_sales_open: true,
      });
    }
    setConcertModalOpen(true);
  };

  const handleSaveConcert = async (e) => {
    e.preventDefault();
    setLoadingAction(true);
    try {
      const selectedVenueId = Number(concertForm.venue_id) || (venues[0]?.id || 1);
      const payload = {
        ...concertForm,
        venue_id: selectedVenueId,
        banner_url: concertForm.banner_url?.trim() || 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80',
        event_date: concertForm.event_date ? concertForm.event_date.substring(0, 10) : '2026-11-20',
        event_time: concertForm.event_time ? (concertForm.event_time.length === 5 ? concertForm.event_time + ':00' : concertForm.event_time) : '19:00:00',
      };

      if (editingConcert) {
        await fetchApi(`/concerts/${editingConcert.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        showNotification(`Konser "${concertForm.title}" berhasil diperbarui!`);
      } else {
        await fetchApi('/concerts', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        showNotification(`Konser "${concertForm.title}" berhasil ditambahkan!`);
      }

      setConcertModalOpen(false);
      loadConcerts();
      loadOverview();
    } catch (err) {
      showNotification(err.message || 'Gagal menyimpan data konser', true);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDeleteConcert = async (id, title) => {
    if (!window.confirm(`Hapus konser "${title}" secara permanen?`)) return;
    try {
      await fetchApi(`/concerts/${id}`, { method: 'DELETE' });
      showNotification(`Konser "${title}" berhasil dihapus.`);
      loadConcerts();
      loadOverview();
    } catch (err) {
      showNotification(err.message || 'Gagal menghapus konser', true);
    }
  };

  // ---------------------------------------------------------------------------
  // TICKET CATEGORY CRUD HANDLERS
  // ---------------------------------------------------------------------------
  const handleOpenTicketModal = (ticket = null) => {
    if (ticket) {
      setEditingTicket(ticket);
      setTicketForm({
        name: ticket.name || '',
        description: ticket.description || '',
        price: Number(ticket.price) || 350000,
        total_quota: Number(ticket.total_quota) || 500,
        type: ticket.type || 'FESTIVAL',
      });
    } else {
      setEditingTicket(null);
      setTicketForm({
        name: 'Festival Standing',
        description: 'Area berdiri depan panggung utama',
        price: 450000,
        total_quota: 500,
        type: 'FESTIVAL',
      });
    }
    setTicketModalOpen(true);
  };

  const handleSaveTicket = async (e) => {
    e.preventDefault();
    if (!selectedConcertForTickets) {
      alert('Pilih konser terlebih dahulu');
      return;
    }

    setLoadingAction(true);
    try {
      if (editingTicket) {
        await fetchApi(`/tickets/${editingTicket.id}`, {
          method: 'PUT',
          body: JSON.stringify({
            name: ticketForm.name,
            description: ticketForm.description,
            price: Number(ticketForm.price),
            type: ticketForm.type,
          }),
        });
        showNotification(`Kategori tiket "${ticketForm.name}" berhasil diperbarui!`);
      } else {
        await fetchApi(`/concerts/${selectedConcertForTickets.id}/tickets`, {
          method: 'POST',
          body: JSON.stringify({
            name: ticketForm.name,
            description: ticketForm.description,
            price: Number(ticketForm.price),
            total_quota: Number(ticketForm.total_quota),
            type: ticketForm.type,
          }),
        });
        showNotification(`Kategori tiket "${ticketForm.name}" berhasil ditambahkan!`);
      }

      setTicketModalOpen(false);
      loadTicketsForConcert(selectedConcertForTickets.id);
    } catch (err) {
      showNotification(err.message || 'Gagal menyimpan kategori tiket', true);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDeleteTicket = async (id, name) => {
    if (!window.confirm(`Hapus kategori tiket "${name}"?`)) return;
    try {
      await fetchApi(`/tickets/${id}`, { method: 'DELETE' });
      showNotification(`Kategori tiket "${name}" berhasil dihapus.`);
      if (selectedConcertForTickets) loadTicketsForConcert(selectedConcertForTickets.id);
    } catch (err) {
      showNotification(err.message || 'Gagal menghapus kategori tiket (Mungkin sudah memiliki order aktif)', true);
    }
  };

  // ---------------------------------------------------------------------------
  // ARTIST CRUD HANDLERS
  // ---------------------------------------------------------------------------
  const handleOpenArtistModal = (artist = null) => {
    if (artist) {
      setEditingArtist(artist);
      setArtistForm({
        name: artist.name || '',
        bio: artist.bio || '',
        photo_url: artist.photo_url || '',
      });
    } else {
      setEditingArtist(null);
      setArtistForm({
        name: '',
        bio: 'Penyanyi dan musisi berbakat Indonesia dengan jutaan pendengar aktif.',
        photo_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
      });
    }
    setArtistModalOpen(true);
  };

  const handleSaveArtist = async (e) => {
    e.preventDefault();
    setLoadingAction(true);
    try {
      if (editingArtist) {
        await fetchApi(`/artists/${editingArtist.id}`, {
          method: 'PUT',
          body: JSON.stringify(artistForm),
        });
        showNotification(`Data artis "${artistForm.name}" berhasil diperbarui!`);
      } else {
        await fetchApi('/artists', {
          method: 'POST',
          body: JSON.stringify(artistForm),
        });
        showNotification(`Artis "${artistForm.name}" berhasil ditambahkan!`);
      }

      setArtistModalOpen(false);
      loadArtists();
    } catch (err) {
      showNotification(err.message || 'Gagal menyimpan data artis', true);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDeleteArtist = async (id, name) => {
    if (!window.confirm(`Hapus artis "${name}"?`)) return;
    try {
      await fetchApi(`/artists/${id}`, { method: 'DELETE' });
      showNotification(`Artis "${name}" berhasil dihapus.`);
      loadArtists();
    } catch (err) {
      showNotification(err.message || 'Gagal menghapus artis', true);
    }
  };

  // ---------------------------------------------------------------------------
  // VENUE CRUD HANDLERS
  // ---------------------------------------------------------------------------
  const handleOpenVenueModal = (venue = null) => {
    if (venue) {
      setEditingVenue(venue);
      setVenueForm({
        name: venue.name || '',
        city_id: venue.city_id || (cities[0]?.id || 1),
        address: venue.address || '',
        capacity: venue.capacity || 5000,
      });
    } else {
      setEditingVenue(null);
      setVenueForm({
        name: '',
        city_id: cities[0]?.id || 1,
        address: '',
        capacity: 10000,
      });
    }
    setVenueModalOpen(true);
  };

  const handleSaveVenue = async (e) => {
    e.preventDefault();
    setLoadingAction(true);
    try {
      const payload = {
        ...venueForm,
        city_id: Number(venueForm.city_id),
        capacity: Number(venueForm.capacity),
      };

      if (editingVenue) {
        await fetchApi(`/venues/${editingVenue.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        showNotification(`Venue "${venueForm.name}" berhasil diperbarui!`);
      } else {
        await fetchApi('/venues', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        showNotification(`Venue "${venueForm.name}" berhasil ditambahkan!`);
      }

      setVenueModalOpen(false);
      loadVenues();
    } catch (err) {
      showNotification(err.message || 'Gagal menyimpan data venue', true);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDeleteVenue = async (id, name) => {
    if (!window.confirm(`Hapus venue "${name}"?`)) return;
    try {
      await fetchApi(`/venues/${id}`, { method: 'DELETE' });
      showNotification(`Venue "${name}" berhasil dihapus.`);
      loadVenues();
    } catch (err) {
      showNotification(err.message || 'Gagal menghapus venue', true);
    }
  };

  // ---------------------------------------------------------------------------
  // PROMO CRUD HANDLERS
  // ---------------------------------------------------------------------------
  const handleOpenPromoModal = (promo = null) => {
    if (promo) {
      setEditingPromo(promo);
      setPromoForm({
        code: promo.code || '',
        discount_type: promo.discount_type || 'NOMINAL',
        discount_value: Number(promo.discount_value) || 50000,
        min_purchase: Number(promo.min_purchase) || 250000,
        max_discount: promo.max_discount ? Number(promo.max_discount) : null,
        quota: Number(promo.quota) || 100,
        valid_until: promo.valid_until ? promo.valid_until.substring(0, 19).replace('T', ' ') : '2026-12-31 23:59:59',
        is_active: promo.is_active ?? true,
      });
    } else {
      setEditingPromo(null);
      setPromoForm({
        code: '',
        discount_type: 'NOMINAL',
        discount_value: 50000,
        min_purchase: 250000,
        max_discount: 100000,
        quota: 100,
        valid_until: '2026-12-31 23:59:59',
        is_active: true,
      });
    }
    setPromoModalOpen(true);
  };

  const handleSavePromo = async (e) => {
    e.preventDefault();
    setLoadingAction(true);
    try {
      const payload = {
        ...promoForm,
        discount_value: Number(promoForm.discount_value),
        min_purchase: Number(promoForm.min_purchase),
        max_discount: promoForm.max_discount ? Number(promoForm.max_discount) : null,
        quota: Number(promoForm.quota),
        is_active: Boolean(promoForm.is_active),
      };

      if (editingPromo) {
        await fetchApi(`/promos/${editingPromo.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        showNotification(`Promo "${promoForm.code}" berhasil diperbarui!`);
      } else {
        await fetchApi('/promos', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        showNotification(`Voucher promo "${promoForm.code}" berhasil dibuat!`);
      }

      setPromoModalOpen(false);
      loadPromos();
    } catch (err) {
      showNotification(err.message || 'Gagal menyimpan promo', true);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDeletePromo = async (id, code) => {
    if (!window.confirm(`Hapus voucher promo "${code}"?`)) return;
    try {
      await fetchApi(`/promos/${id}`, { method: 'DELETE' });
      showNotification(`Voucher promo "${code}" berhasil dihapus.`);
      loadPromos();
    } catch (err) {
      showNotification(err.message || 'Gagal menghapus promo', true);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#090D16', color: '#F8FAFC', display: 'flex', flexDirection: 'column' }}>
      
      {/* Efferd AppShell Header */}
      <header style={{ height: 64, background: '#0F172A', borderBottom: '1px solid #1E293B', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg, #7C3AED, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={20} color="#FFF" />
          </div>
          <div>
            <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: '-0.02em', color: '#FFF' }}>
              ConcertHub <span style={{ color: '#7C3AED' }}>EFFORD DASHBOARD 2</span>
            </span>
          </div>
        </div>

        {/* Right Admin Avatar & Logout Action */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
              alt="Admin Avatar" 
              style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '2px solid #7C3AED' }} 
            />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC' }}>Super Administrator</div>
              <div style={{ fontSize: 11, color: '#10B981', fontWeight: 600 }}>● Active Operator</div>
            </div>
          </div>

          <button 
            onClick={() => {
              if (window.confirm('Keluar dari Admin Dashboard?')) {
                logout();
                onNavigate('landing');
              }
            }} 
            className="btn btn-outline" 
            style={{ padding: '8px 16px', fontSize: 13, borderColor: 'rgba(239,68,68,0.4)', color: '#EF4444' }}
          >
            <LogOut size={14} /> Keluar (Logout)
          </button>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', flex: 1 }}>
        
        {/* Sidebar Tabs */}
        <aside style={{ background: '#0F172A', borderRight: '1px solid #1E293B', padding: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, padding: '0 8px' }}>
            EFFORD NAVIGATION
          </div>

          {[
            { id: 'overview', label: 'Executive Analytics', icon: LayoutDashboard },
            { id: 'users', label: 'Pantau & Kelola User', icon: Users },
            { id: 'orders', label: 'Verifikasi Pembayaran', icon: CheckSquare },
            { id: 'chat', label: 'Pusat Chat & CS Support', icon: MessageSquare, badge: chatThreads.reduce((s, t) => s + (t.unread_count || 0), 0) },
            { id: 'concerts', label: 'Kelola Katalog Konser', icon: Ticket },
            { id: 'tickets', label: 'Kelola Kategori & Quota Tiket', icon: Settings },
            { id: 'artists', label: 'Kelola Master Artis', icon: Music },
            { id: 'venues', label: 'Kelola Venue & Kota', icon: MapPin },
            { id: 'promos', label: 'Kelola Voucher Promo', icon: Tag },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'chat' && chatThreads.length > 0 && !selectedChatUser) {
                    setSelectedChatUser(chatThreads[0]);
                  }
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: 12,
                  fontSize: 14,
                  fontWeight: isActive ? 700 : 500,
                  background: isActive ? 'linear-gradient(90deg, #7C3AED, #6D28D9)' : 'none',
                  color: isActive ? '#FFFFFF' : '#94A3B8',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s ease',
                  width: '100%',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </div>
                {tab.badge > 0 && (
                  <span style={{ background: '#EF4444', color: '#FFF', fontSize: 11, fontWeight: 800, padding: '2px 8px', borderRadius: 9999 }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Content Body */}
        <main style={{ padding: 32, overflowY: 'auto' }}>
          
          {actionSuccessMsg && (
            <div style={{ padding: '12px 20px', borderRadius: 12, background: 'rgba(34,197,94,0.15)', border: '1px solid #22C55E', color: '#22C55E', fontSize: 14, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <Check size={18} /> {actionSuccessMsg}
            </div>
          )}

          {actionErrorMsg && (
            <div style={{ padding: '12px 20px', borderRadius: 12, background: 'rgba(239,68,68,0.15)', border: '1px solid #EF4444', color: '#EF4444', fontSize: 14, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <AlertCircle size={18} /> {actionErrorMsg}
            </div>
          )}

          {/* TAB 1: EXECUTIVE ANALYTICS */}
          {activeTab === 'overview' && (
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 24, color: '#F8FAFC' }}>Executive Analytics & Overview Metric</h2>

              {/* 5 Stat Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginBottom: 32 }}>
                <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 20, borderRadius: 18, borderLeft: '4px solid #7C3AED' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>TOTAL REVENUE (PAID)</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#7C3AED', marginTop: 6 }}>
                    Rp {summary?.total_revenue ? summary.total_revenue.toLocaleString('id-ID') : '9.850.000'}
                  </div>
                </div>

                <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 20, borderRadius: 18, borderLeft: '4px solid #06B6D4' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>TIKET TERJUAL</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#06B6D4', marginTop: 6 }}>
                    {summary?.total_tickets_sold || 4} Tiket
                  </div>
                </div>

                <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 20, borderRadius: 18, borderLeft: '4px solid #F59E0B' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>PENDING VERIFIKASI</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#F59E0B', marginTop: 6 }}>
                    {summary?.pending_verifications || 1} Resi
                  </div>
                </div>

                <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 20, borderRadius: 18, borderLeft: '4px solid #22C55E' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>TOTAL CUSTOMER</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#22C55E', marginTop: 6 }}>
                    {summary?.total_users || 4} Akun
                  </div>
                </div>

                <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 20, borderRadius: 18, borderLeft: '4px solid #EC4899' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>KONSER AKTIF</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#EC4899', marginTop: 6 }}>
                    {summary?.active_concerts || concerts.length} Event
                  </div>
                </div>
              </div>

              {/* Chart Visualizers */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 32 }}>
                <div style={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 20, padding: 24 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: '#F8FAFC' }}>Grafik Tren Penjualan Tiket Per Hari</h3>
                  
                  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 200, padding: '0 16px', borderBottom: '1px solid #334155' }}>
                    {salesTrendData.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: 1 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#7C3AED' }}>Rp {(item.amount / 1000000).toFixed(1)}M</div>
                        <div style={{ width: 36, height: item.height, background: 'linear-gradient(180deg, #7C3AED, #06B6D4)', borderRadius: '8px 8px 0 0' }} />
                        <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 8 }}>{item.day}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 20, padding: 24 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: '#F8FAFC' }}>Distribusi Kategori Tiket</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {categoryDistribution.map((cat, idx) => (
                      <div key={idx}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                          <span style={{ color: '#F8FAFC', fontWeight: 600 }}>{cat.name}</span>
                          <span style={{ color: cat.color, fontWeight: 800 }}>{cat.count} Tiket</span>
                        </div>
                        <div style={{ height: 10, background: '#0F172A', borderRadius: 9999, overflow: 'hidden' }}>
                          <div style={{ width: cat.percentage, height: '100%', background: cat.color, borderRadius: 9999 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: USER MONITORING */}
          {activeTab === 'users' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Pemantauan Akun Pengguna (Customer Monitoring)</h2>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>Pantau histori transaksi belanja tiket dan kelola hak akses role pengguna.</p>
                </div>
                <button onClick={loadUsers} className="btn btn-outline" style={{ fontSize: 13 }}>
                  <RefreshCw size={14} /> Refresh Data User
                </button>
              </div>

              <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 24, borderRadius: 20 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                      <th style={{ padding: 12 }}>User ID</th>
                      <th style={{ padding: 12 }}>Nama User</th>
                      <th style={{ padding: 12 }}>Email & No HP</th>
                      <th style={{ padding: 12 }}>Role</th>
                      <th style={{ padding: 12 }}>Total Order</th>
                      <th style={{ padding: 12 }}>Total Belanja (Paid)</th>
                      <th style={{ padding: 12 }}>Aksi Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.map((u) => (
                      <tr key={u.id} style={{ borderBottom: '1px solid #334155' }}>
                        <td style={{ padding: 12, fontWeight: 700, color: '#64748B' }}>#{u.id}</td>
                        <td style={{ padding: 12, fontWeight: 700, color: '#F8FAFC' }}>{u.name}</td>
                        <td style={{ padding: 12 }}>
                          <div>{u.email}</div>
                          <div style={{ fontSize: 12, color: '#64748B' }}>{u.phone || '-'}</div>
                        </td>
                        <td style={{ padding: 12 }}>
                          <span className={`badge ${u.role === 'ADMIN' ? 'badge-paid' : 'badge-pending'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td style={{ padding: 12, textAlign: 'center', fontWeight: 700 }}>{u.total_orders} Order</td>
                        <td style={{ padding: 12, fontWeight: 800, color: '#7C3AED' }}>
                          Rp {Number(u.total_spent).toLocaleString('id-ID')}
                        </td>
                        <td style={{ padding: 12 }}>
                          <button
                            onClick={() => handleToggleUserRole(u.id, u.role)}
                            className="btn btn-outline"
                            style={{ padding: '6px 12px', fontSize: 12 }}
                          >
                            {u.role === 'ADMIN' ? 'Demote ke Customer' : 'Promote ke Admin'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: VERIFY ORDERS */}
          {activeTab === 'orders' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Verifikasi Bukti Transfer & Log Pemesanan</h2>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>Periksa resi transfer pembayaran user, lakukan approval 1-klik, dan terbitkan e-tiket.</p>
                </div>
                <button onClick={loadOrders} className="btn btn-outline" style={{ fontSize: 13 }}>
                  <RefreshCw size={14} /> Refresh Log Pesanan
                </button>
              </div>

              {/* Pending Orders Action Cards Log */}
              {orders.filter(o => o.status === 'PENDING_VERIFICATION' || o.status === 'PENDING_PAYMENT').length > 0 && (
                <div style={{ marginBottom: 32 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#F59E0B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <AlertCircle size={18} /> PESANAN PENDING MENUNGGU VERIFIKASI ({orders.filter(o => o.status === 'PENDING_VERIFICATION' || o.status === 'PENDING_PAYMENT').length})
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 16 }}>
                    {orders.filter(o => o.status === 'PENDING_VERIFICATION' || o.status === 'PENDING_PAYMENT').map((ord) => (
                      <div 
                        key={ord.id}
                        style={{
                          background: '#1E293B',
                          border: '1px solid #F59E0B',
                          borderRadius: 20,
                          padding: 20,
                          boxShadow: '0 8px 24px rgba(245,158,11,0.15)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                          <span style={{ fontSize: 15, fontWeight: 800, color: '#7C3AED' }}>#{ord.order_number}</span>
                          <span className={ord.status === 'PENDING_VERIFICATION' ? 'badge badge-pending' : 'badge badge-draft'}>
                            {ord.status}
                          </span>
                        </div>

                        <div style={{ fontSize: 14, fontWeight: 700, color: '#F8FAFC', marginBottom: 4 }}>
                          {ord.user_name} ({ord.user_email})
                        </div>

                        <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 12 }}>
                          Item: <strong>{ord.items && ord.items.length > 0 ? ord.items.map(i => `${i.concert_title} (${i.category_name})`).join(', ') : 'Tiket Konser'}</strong>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0F172A', padding: 12, borderRadius: 12, marginBottom: 16 }}>
                          <div>
                            <div style={{ fontSize: 11, color: '#64748B', fontWeight: 600 }}>TOTAL BIYA</div>
                            <div style={{ fontSize: 16, fontWeight: 800, color: '#22C55E' }}>Rp {Number(ord.total_amount).toLocaleString('id-ID')}</div>
                          </div>
                          {ord.payment_proof && (
                            <img 
                              src={ord.payment_proof.image_url} 
                              alt="Resi" 
                              style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', border: '1px solid #334155' }} 
                            />
                          )}
                        </div>

                        <div style={{ display: 'flex', gap: 10 }}>
                          {ord.status === 'PENDING_VERIFICATION' ? (
                            <>
                              <button 
                                onClick={() => handleVerifyOrder(ord.id, 'APPROVED')} 
                                className="btn btn-primary" 
                                style={{ flex: 1, padding: '10px', fontSize: 13, justifyContent: 'center' }}
                              >
                                <Check size={14} /> Approve & Terbitkan
                              </button>
                              <button 
                                onClick={() => setSelectedOrderForVerify(ord)} 
                                className="btn btn-outline" 
                                style={{ padding: '10px 14px', fontSize: 13 }}
                              >
                                <Eye size={14} /> Detail
                              </button>
                            </>
                          ) : (
                            <button 
                              onClick={() => setSelectedOrderForVerify(ord)} 
                              className="btn btn-outline" 
                              style={{ width: '100%', padding: '10px', fontSize: 13, justifyContent: 'center' }}
                            >
                              <Eye size={14} /> Cek Status Resi
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Table of All Orders Log */}
              <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 24, borderRadius: 20 }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Riwayat Seluruh Transaksi Pemesanan</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                      <th style={{ padding: 12 }}>No. Order</th>
                      <th style={{ padding: 12 }}>Customer</th>
                      <th style={{ padding: 12 }}>Tiket & Event</th>
                      <th style={{ padding: 12 }}>Total Biaya</th>
                      <th style={{ padding: 12 }}>Status</th>
                      <th style={{ padding: 12 }}>Aksi Verifikasi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((ord) => (
                      <tr key={ord.id} style={{ borderBottom: '1px solid #334155' }}>
                        <td style={{ padding: 12, fontWeight: 700, color: '#7C3AED' }}>#{ord.order_number}</td>
                        <td style={{ padding: 12 }}>
                          <div style={{ fontWeight: 600, color: '#F8FAFC' }}>{ord.user_name}</div>
                          <div style={{ fontSize: 12, color: '#64748B' }}>{ord.user_email}</div>
                        </td>
                        <td style={{ padding: 12, fontSize: 13 }}>
                          {ord.items && ord.items.length > 0 ? ord.items.map(i => `${i.concert_title} (${i.category_name})`).join(', ') : 'Tiket Konser'}
                        </td>
                        <td style={{ padding: 12, fontWeight: 700, color: '#22C55E' }}>Rp {Number(ord.total_amount).toLocaleString('id-ID')}</td>
                        <td style={{ padding: 12 }}><span className={ord.status === 'PAID' ? 'badge badge-paid' : 'badge badge-pending'}>{ord.status}</span></td>
                        <td style={{ padding: 12 }}>
                          {ord.status === 'PENDING_VERIFICATION' ? (
                            <button onClick={() => setSelectedOrderForVerify(ord)} className="btn btn-primary" style={{ padding: '6px 14px', fontSize: 12 }}>
                              <Eye size={14} /> Cek Resi Transfer
                            </button>
                          ) : (
                            <span style={{ fontSize: 12, color: '#64748B' }}>Selesai / Diproses</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: CS SUPPORT CHAT */}
          {activeTab === 'chat' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Pusat Chat & CS Support Multi-User</h2>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>
                    Kelola dan balas pesan pertanyaan dari pelanggan secara terpisah untuk setiap pengguna.
                  </p>
                </div>
                <button onClick={loadChatThreads} className="btn btn-outline" style={{ fontSize: 13 }}>
                  <RefreshCw size={14} /> Refresh Chat
                </button>
              </div>

              {/* Chat Split Container */}
              <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, height: 600, background: '#1E293B', border: '1px solid #334155', borderRadius: 20, overflow: 'hidden' }}>
                
                {/* Left Sidebar: Threads List */}
                <div style={{ borderRight: '1px solid #334155', display: 'flex', flexDirection: 'column', background: '#0F172A' }}>
                  <div style={{ padding: 16, borderBottom: '1px solid #1E293B' }}>
                    <div style={{ position: 'relative' }}>
                      <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: '#64748B' }} />
                      <input 
                        type="text"
                        placeholder="Cari user / email..."
                        value={chatSearch}
                        onChange={(e) => setChatSearch(e.target.value)}
                        style={{
                          width: '100%',
                          background: '#1E293B',
                          border: '1px solid #334155',
                          borderRadius: 10,
                          padding: '8px 12px 8px 36px',
                          color: '#F8FAFC',
                          fontSize: 13,
                          outline: 'none',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                    {chatThreads.filter(t => t.user_name?.toLowerCase().includes(chatSearch.toLowerCase()) || t.user_email?.toLowerCase().includes(chatSearch.toLowerCase())).length === 0 ? (
                      <div style={{ padding: 24, textAlign: 'center', color: '#64748B', fontSize: 13 }}>
                        Belum ada pesan chat dari pengguna.
                      </div>
                    ) : (
                      chatThreads
                        .filter(t => t.user_name?.toLowerCase().includes(chatSearch.toLowerCase()) || t.user_email?.toLowerCase().includes(chatSearch.toLowerCase()))
                        .map((thread) => {
                          const isSelected = selectedChatUser?.user_id === thread.user_id;
                          return (
                            <div 
                              key={thread.user_id}
                              onClick={() => {
                                setSelectedChatUser(thread);
                                loadConversation(thread.user_id);
                              }}
                              style={{
                                padding: '14px 16px',
                                borderBottom: '1px solid #1E293B',
                                cursor: 'pointer',
                                background: isSelected ? 'rgba(124, 58, 237, 0.15)' : 'transparent',
                                borderLeft: isSelected ? '4px solid #7C3AED' : '4px solid transparent',
                                transition: 'all 0.2s ease',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                                <div style={{ fontWeight: 700, fontSize: 14, color: isSelected ? '#7C3AED' : '#F8FAFC' }}>
                                  {thread.user_name}
                                </div>
                                {thread.unread_count > 0 && (
                                  <span style={{ background: '#EF4444', color: '#FFF', fontSize: 11, fontWeight: 800, padding: '2px 6px', borderRadius: 9999 }}>
                                    {thread.unread_count} baru
                                  </span>
                                )}
                              </div>
                              <div style={{ fontSize: 12, color: '#64748B', marginBottom: 6 }}>{thread.user_email}</div>
                              <div style={{ fontSize: 12, color: '#94A3B8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {thread.last_is_admin_reply ? 'Anda: ' : ''}{thread.last_message}
                              </div>
                            </div>
                          );
                        })
                    )}
                  </div>
                </div>

                {/* Right Area: Conversation Box */}
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#1E293B' }}>
                  {selectedChatUser ? (
                    <>
                      {/* Thread Header */}
                      <div style={{ padding: '14px 20px', background: '#0F172A', borderBottom: '1px solid #334155', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #7C3AED, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#FFF', fontSize: 14 }}>
                            {selectedChatUser.user_name.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 800, color: '#F8FAFC' }}>{selectedChatUser.user_name}</div>
                            <div style={{ fontSize: 12, color: '#94A3B8' }}>{selectedChatUser.user_email}</div>
                          </div>
                        </div>
                        <span className="badge badge-paid" style={{ fontSize: 11 }}>● Thread Aktif</span>
                      </div>

                      {/* Chat Messages */}
                      <div style={{ flex: 1, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12, background: '#1E293B' }}>
                        {chatMessages.length === 0 ? (
                          <div style={{ margin: 'auto', textAlign: 'center', color: '#64748B' }}>
                            Pesan percakapan belum dimuat.
                          </div>
                        ) : (
                          chatMessages.map((msg) => {
                            const isAdmin = msg.is_admin_reply;
                            return (
                              <div 
                                key={msg.id}
                                style={{
                                  alignSelf: isAdmin ? 'flex-end' : 'flex-start',
                                  maxWidth: '75%',
                                }}
                              >
                                <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4, textAlign: isAdmin ? 'right' : 'left' }}>
                                  {isAdmin ? 'Super Administrator (Anda)' : selectedChatUser.user_name}
                                </div>
                                <div 
                                  style={{
                                    padding: '10px 16px',
                                    borderRadius: isAdmin ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                                    background: isAdmin ? 'linear-gradient(135deg, #7C3AED, #6D28D9)' : '#0F172A',
                                    color: '#F8FAFC',
                                    fontSize: 13,
                                    lineHeight: 1.5,
                                    border: isAdmin ? 'none' : '1px solid #334155',
                                  }}
                                >
                                  {msg.message}
                                </div>
                                <div style={{ fontSize: 10, color: '#64748B', marginTop: 4, textAlign: isAdmin ? 'right' : 'left' }}>
                                  {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>

                      {/* Input Reply Footer */}
                      <form onSubmit={handleSendAdminReply} style={{ padding: 16, background: '#0F172A', borderTop: '1px solid #334155', display: 'flex', gap: 12 }}>
                        <input 
                          type="text"
                          placeholder={`Balas ke ${selectedChatUser.user_name}...`}
                          value={adminReplyText}
                          onChange={(e) => setAdminReplyText(e.target.value)}
                          style={{
                            flex: 1,
                            background: '#1E293B',
                            border: '1px solid #334155',
                            borderRadius: 12,
                            padding: '12px 16px',
                            color: '#F8FAFC',
                            fontSize: 14,
                            outline: 'none',
                          }}
                        />
                        <button 
                          type="submit"
                          disabled={sendingReply || !adminReplyText.trim()}
                          className="btn btn-primary"
                          style={{ padding: '0 20px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}
                        >
                          <Send size={16} /> Balas Chat
                        </button>
                      </form>
                    </>
                  ) : (
                    <div style={{ margin: 'auto', textAlign: 'center', padding: 32, color: '#64748B' }}>
                      <MessageSquare size={48} color="#7C3AED" style={{ marginBottom: 12 }} />
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#F8FAFC', marginBottom: 4 }}>Pusat Dukungan CS Multi-User</div>
                      <div style={{ fontSize: 13 }}>Pilih salah satu percakapan user dari daftar sebelah kiri untuk membalas chat.</div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: CONCERTS CRUD */}
          {activeTab === 'concerts' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Kelola Katalog Konser</h2>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>Tambah, edit, hapus, dan buka/tutup penjualan tiket konser.</p>
                </div>
                <button onClick={() => handleOpenConcertModal(null)} className="btn btn-primary">
                  <Plus size={16} /> Tambah Konser Baru
                </button>
              </div>

              <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 24, borderRadius: 20 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                      <th style={{ padding: 12 }}>ID</th>
                      <th style={{ padding: 12 }}>Judul Konser</th>
                      <th style={{ padding: 12 }}>Genre</th>
                      <th style={{ padding: 12 }}>Venue & Kota</th>
                      <th style={{ padding: 12 }}>Tanggal</th>
                      <th style={{ padding: 12 }}>Kontrol Penjualan</th>
                      <th style={{ padding: 12, textAlign: 'center' }}>Aksi Edit / Tiket / Hapus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {concerts.map((c) => (
                      <tr key={c.id} style={{ borderBottom: '1px solid #334155' }}>
                        <td style={{ padding: 12, fontWeight: 700, color: '#64748B' }}>#{c.id}</td>
                        <td style={{ padding: 12, fontWeight: 700, color: '#F8FAFC' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <img src={c.banner_url || 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=200&q=80'} alt="" style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover' }} />
                            <span>{c.title}</span>
                          </div>
                        </td>
                        <td style={{ padding: 12 }}><span style={{ color: '#06B6D4', fontWeight: 600 }}>{c.genre}</span></td>
                        <td style={{ padding: 12 }}>{c.venue_name || 'Venue'}, {c.city_name || 'Kota'}</td>
                        <td style={{ padding: 12 }}>{c.event_date}</td>
                        <td style={{ padding: 12 }}>
                          <button
                            onClick={() => handleToggleSales(c.id, c.is_sales_open)}
                            style={{ 
                              padding: '6px 14px', 
                              borderRadius: 9999, 
                              fontSize: 12, 
                              fontWeight: 700, 
                              border: 'none', 
                              cursor: 'pointer',
                              background: c.is_sales_open ? 'rgba(34,197,94,0.18)' : 'rgba(239,68,68,0.18)',
                              color: c.is_sales_open ? '#22C55E' : '#EF4444',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6
                            }}
                          >
                            {c.is_sales_open ? <Unlock size={13} /> : <Lock size={13} />}
                            {c.is_sales_open ? 'SALES OPEN' : 'SALES CLOSED'}
                          </button>
                        </td>
                        <td style={{ padding: 12, textAlign: 'center' }}>
                          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                            <button
                              onClick={() => { setSelectedConcertForTickets(c); setActiveTab('tickets'); }}
                              className="btn btn-outline"
                              style={{ padding: '6px 10px', fontSize: 12, color: '#7C3AED', borderColor: 'rgba(124, 58, 237, 0.4)' }}
                              title="Kelola Kategori Tiket"
                            >
                              <Settings size={14} /> Tiket
                            </button>
                            <button
                              onClick={() => handleOpenConcertModal(c)}
                              className="btn btn-outline"
                              style={{ padding: '6px 10px', fontSize: 12 }}
                              title="Edit Konser"
                            >
                              <Edit size={14} color="#06B6D4" />
                            </button>
                            <button
                              onClick={() => handleDeleteConcert(c.id, c.title)}
                              className="btn btn-outline"
                              style={{ padding: '6px 10px', fontSize: 12, borderColor: 'rgba(239,68,68,0.4)' }}
                              title="Hapus Konser"
                            >
                              <Trash2 size={14} color="#EF4444" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: TICKETS & CATEGORIES CRUD */}
          {activeTab === 'tickets' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Kelola Kategori Tiket & Status Penjualan</h2>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>Atur daftar kategori tiket (VIP, CAT 1, Festival), harga, kuota, serta status buka/tutup penjualan.</p>
                </div>
                
                {selectedConcertForTickets && (
                  <button onClick={() => handleOpenTicketModal(null)} className="btn btn-primary">
                    <Plus size={16} /> Tambah Kategori Tiket
                  </button>
                )}
              </div>

              {/* Concert Selector Dropdown & Sales Toggle Banner */}
              <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 24, borderRadius: 20, marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
                  <div style={{ flex: 1, minWidth: 280 }}>
                    <label style={{ fontSize: 13, fontWeight: 700, color: '#94A3B8', display: 'block', marginBottom: 8 }}>PILIH EVENT KONSER</label>
                    <select
                      value={selectedConcertForTickets?.id || ''}
                      onChange={(e) => {
                        const found = concerts.find((c) => c.id === Number(e.target.value));
                        if (found) setSelectedConcertForTickets(found);
                      }}
                      className="input-field"
                      style={{ background: '#0F172A', fontSize: 15, fontWeight: 700 }}
                    >
                      {concerts.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title} ({c.event_date}) - [{c.is_sales_open ? 'SALES OPEN' : 'SALES CLOSED'}]
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedConcertForTickets && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#0F172A', border: '1px solid #334155', padding: '12px 20px', borderRadius: 16 }}>
                      <div>
                        <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>STATUS PENJUALAN TIKET</div>
                        <div style={{ fontSize: 14, fontWeight: 800, color: selectedConcertForTickets.is_sales_open ? '#22C55E' : '#EF4444', marginTop: 2 }}>
                          {selectedConcertForTickets.is_sales_open ? 'Penjualan Tiket DIBUKA' : 'Penjualan Tiket DITUTUP'}
                        </div>
                      </div>

                      <button
                        onClick={() => handleToggleSales(selectedConcertForTickets.id, selectedConcertForTickets.is_sales_open)}
                        className={`btn ${selectedConcertForTickets.is_sales_open ? 'btn-danger' : 'btn-primary'}`}
                        style={{ padding: '10px 18px', fontSize: 13 }}
                      >
                        {selectedConcertForTickets.is_sales_open ? <Lock size={15} /> : <Unlock size={15} />}
                        {selectedConcertForTickets.is_sales_open ? 'Tutup Penjualan Tiket' : 'Buka Penjualan Tiket'}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Tickets Table */}
              <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 24, borderRadius: 20 }}>
                {ticketsList.length === 0 ? (
                  <div style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>
                    <Ticket size={40} color="#7C3AED" style={{ marginBottom: 12, opacity: 0.7 }} />
                    <h4 style={{ fontSize: 18, color: '#F8FAFC', marginBottom: 6 }}>Belum Ada Kategori Tiket</h4>
                    <p style={{ fontSize: 14 }}>Silakan klik "Tambah Kategori Tiket" untuk menambahkan VIP / Festival tiket untuk konser ini.</p>
                  </div>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                        <th style={{ padding: 12 }}>Nama Kategori</th>
                        <th style={{ padding: 12 }}>Tipe Tiket</th>
                        <th style={{ padding: 12 }}>Harga Satuan</th>
                        <th style={{ padding: 12 }}>Sisa Kuota Tiket</th>
                        <th style={{ padding: 12 }}>Total Kuota Awal</th>
                        <th style={{ padding: 12, textAlign: 'center' }}>Aksi Edit / Hapus</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ticketsList.map((t) => (
                        <tr key={t.id} style={{ borderBottom: '1px solid #334155' }}>
                          <td style={{ padding: 12, fontWeight: 800, color: '#F8FAFC' }}>
                            <div>{t.name}</div>
                            {t.description && <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 400 }}>{t.description}</div>}
                          </td>
                          <td style={{ padding: 12 }}>
                            <span className={`badge ${t.type === 'SEATED' ? 'badge-paid' : 'badge-pending'}`}>
                              {t.type}
                            </span>
                          </td>
                          <td style={{ padding: 12, fontWeight: 800, color: '#7C3AED' }}>
                            Rp {Number(t.price).toLocaleString('id-ID')}
                          </td>
                          <td style={{ padding: 12, fontWeight: 800, color: t.available_quota < 20 ? '#EF4444' : '#22C55E' }}>
                            {t.available_quota} Tiket
                          </td>
                          <td style={{ padding: 12, color: '#94A3B8' }}>{t.total_quota} Tiket</td>
                          <td style={{ padding: 12, textAlign: 'center' }}>
                            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                              <button onClick={() => handleOpenTicketModal(t)} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: 12 }}>
                                <Edit size={14} color="#06B6D4" /> Edit
                              </button>
                              <button onClick={() => handleDeleteTicket(t.id, t.name)} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: 12, borderColor: 'rgba(239,68,68,0.4)' }}>
                                <Trash2 size={14} color="#EF4444" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: ARTISTS CRUD */}
          {activeTab === 'artists' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Kelola Master Data Artis</h2>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>Tambah, perbarui profil, atau hapus performer & line-up artis.</p>
                </div>
                <button onClick={() => handleOpenArtistModal(null)} className="btn btn-primary">
                  <Plus size={16} /> Tambah Artis Baru
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
                {artists.map((a) => (
                  <div key={a.id} style={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 20, padding: 20, textAlign: 'center', position: 'relative' }}>
                    <div style={{ width: 80, height: 80, borderRadius: '50%', overflow: 'hidden', margin: '0 auto 12px auto', border: '2px solid #7C3AED' }}>
                      <img src={a.photo_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80'} alt={a.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h4 style={{ fontSize: 17, fontWeight: 800, color: '#F8FAFC' }}>{a.name}</h4>
                    <p style={{ fontSize: 12, color: '#94A3B8', marginTop: 6, minHeight: 36, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {a.bio || 'Performer'}
                    </p>

                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 16, paddingTop: 14, borderTop: '1px solid #334155' }}>
                      <button onClick={() => handleOpenArtistModal(a)} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: 12 }}>
                        <Edit size={13} color="#06B6D4" /> Edit Profile
                      </button>
                      <button onClick={() => handleDeleteArtist(a.id, a.name)} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: 12, borderColor: 'rgba(239,68,68,0.4)' }}>
                        <Trash2 size={13} color="#EF4444" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: VENUES CRUD */}
          {activeTab === 'venues' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Kelola Master Data Venue</h2>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>Kelola daftar lokasi gedung & stadion pelaksanaan konser.</p>
                </div>
                <button onClick={() => handleOpenVenueModal(null)} className="btn btn-primary">
                  <Plus size={16} /> Tambah Venue Baru
                </button>
              </div>

              <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 24, borderRadius: 20 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                      <th style={{ padding: 12 }}>Nama Venue</th>
                      <th style={{ padding: 12 }}>Kota</th>
                      <th style={{ padding: 12 }}>Alamat Lengkap</th>
                      <th style={{ padding: 12 }}>Kapasitas</th>
                      <th style={{ padding: 12, textAlign: 'center' }}>Aksi Edit / Hapus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {venues.map((v) => (
                      <tr key={v.id} style={{ borderBottom: '1px solid #334155' }}>
                        <td style={{ padding: 12, fontWeight: 700, color: '#F8FAFC' }}>{v.name}</td>
                        <td style={{ padding: 12, color: '#06B6D4', fontWeight: 600 }}>{v.city_name}</td>
                        <td style={{ padding: 12, fontSize: 13, color: '#94A3B8' }}>{v.address}</td>
                        <td style={{ padding: 12, fontWeight: 700, color: '#22C55E' }}>{Number(v.capacity).toLocaleString('id-ID')} Penonton</td>
                        <td style={{ padding: 12, textAlign: 'center' }}>
                          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                            <button onClick={() => handleOpenVenueModal(v)} className="btn btn-outline" style={{ padding: '6px 10px', fontSize: 12 }}>
                              <Edit size={14} color="#06B6D4" />
                            </button>
                            <button onClick={() => handleDeleteVenue(v.id, v.name)} className="btn btn-outline" style={{ padding: '6px 10px', fontSize: 12, borderColor: 'rgba(239,68,68,0.4)' }}>
                              <Trash2 size={14} color="#EF4444" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 8: PROMOS CRUD */}
          {activeTab === 'promos' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Kelola Voucher Promo</h2>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>Atur kode voucher diskon, kuota penggunaan, dan tanggal aktif.</p>
                </div>
                <button onClick={() => handleOpenPromoModal(null)} className="btn btn-primary">
                  <Plus size={16} /> Tambah Voucher Baru
                </button>
              </div>

              <div style={{ background: '#1E293B', border: '1px solid #334155', padding: 24, borderRadius: 20 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                      <th style={{ padding: 12 }}>Kode Promo</th>
                      <th style={{ padding: 12 }}>Tipe & Potongan</th>
                      <th style={{ padding: 12 }}>Min Belanja</th>
                      <th style={{ padding: 12 }}>Penggunaan</th>
                      <th style={{ padding: 12 }}>Validitas</th>
                      <th style={{ padding: 12 }}>Status</th>
                      <th style={{ padding: 12, textAlign: 'center' }}>Aksi Edit / Hapus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {promos.map((p) => (
                      <tr key={p.id} style={{ borderBottom: '1px solid #334155' }}>
                        <td style={{ padding: 12, fontWeight: 900, color: '#7C3AED', letterSpacing: '0.05em' }}>{p.code}</td>
                        <td style={{ padding: 12, fontWeight: 700 }}>
                          {p.discount_type === 'PERCENTAGE' ? `${p.discount_value}%` : `Rp ${Number(p.discount_value).toLocaleString('id-ID')}`}
                        </td>
                        <td style={{ padding: 12 }}>Rp {Number(p.min_purchase).toLocaleString('id-ID')}</td>
                        <td style={{ padding: 12 }}>{p.used_count} / {p.quota} Digunakan</td>
                        <td style={{ padding: 12, fontSize: 12, color: '#94A3B8' }}>s.d {p.valid_until}</td>
                        <td style={{ padding: 12 }}>
                          <span className={`badge ${p.is_active ? 'badge-paid' : 'badge-rejected'}`}>
                            {p.is_active ? 'AKTIF' : 'NONAKTIF'}
                          </span>
                        </td>
                        <td style={{ padding: 12, textAlign: 'center' }}>
                          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                            <button onClick={() => handleOpenPromoModal(p)} className="btn btn-outline" style={{ padding: '6px 10px', fontSize: 12 }}>
                              <Edit size={14} color="#06B6D4" />
                            </button>
                            <button onClick={() => handleDeletePromo(p.id, p.code)} className="btn btn-outline" style={{ padding: '6px 10px', fontSize: 12, borderColor: 'rgba(239,68,68,0.4)' }}>
                              <Trash2 size={14} color="#EF4444" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </main>

      </div>

      {/* --------------------------------------------------------------------- */}
      {/* MODAL 1: CONCERT FORM MODAL */}
      {/* --------------------------------------------------------------------- */}
      {concertModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(9,13,22,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
          <div style={{ background: '#1E293B', border: '1px solid #334155', width: '100%', maxWidth: 640, padding: 32, borderRadius: 24, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#F8FAFC' }}>
                {editingConcert ? 'Edit Data Konser' : 'Tambah Konser Baru'}
              </h3>
              <button onClick={() => setConcertModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSaveConcert} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Judul Konser</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Dewa 19 Featuring All Stars Live"
                  value={concertForm.title}
                  onChange={(e) => setConcertForm({ ...concertForm, title: e.target.value })}
                  className="input-field"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Lokasi Venue</label>
                  <select
                    value={concertForm.venue_id}
                    onChange={(e) => setConcertForm({ ...concertForm, venue_id: e.target.value })}
                    className="input-field"
                    style={{ background: '#0F172A' }}
                  >
                    {venues.map((v) => (
                      <option key={v.id} value={v.id}>{v.name} ({v.city_name || 'Kota'})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Genre Musik</label>
                  <select
                    value={concertForm.genre}
                    onChange={(e) => setConcertForm({ ...concertForm, genre: e.target.value })}
                    className="input-field"
                    style={{ background: '#0F172A' }}
                  >
                    <option value="Pop">Pop</option>
                    <option value="Rock">Rock</option>
                    <option value="Indie">Indie</option>
                    <option value="K-Pop">K-Pop</option>
                    <option value="EDM">EDM</option>
                    <option value="Jazz">Jazz</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Tanggal Acara (YYYY-MM-DD)</label>
                  <input
                    type="date"
                    required
                    value={concertForm.event_date}
                    onChange={(e) => setConcertForm({ ...concertForm, event_date: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Jam Acara (HH:MM:SS)</label>
                  <input
                    type="text"
                    required
                    placeholder="19:00:00"
                    value={concertForm.event_time}
                    onChange={(e) => setConcertForm({ ...concertForm, event_time: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Banner Image Link (URL)</label>
                <input
                  type="text"
                  required
                  placeholder="https://images.unsplash.com/photo-..."
                  value={concertForm.banner_url}
                  onChange={(e) => setConcertForm({ ...concertForm, banner_url: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Deskripsi Konser</label>
                <textarea
                  rows={3}
                  required
                  value={concertForm.description}
                  onChange={(e) => setConcertForm({ ...concertForm, description: e.target.value })}
                  className="input-field"
                  style={{ fontFamily: 'inherit' }}
                />
              </div>

              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
                  <input
                    type="checkbox"
                    checked={concertForm.is_sales_open}
                    onChange={(e) => setConcertForm({ ...concertForm, is_sales_open: e.target.checked })}
                  />
                  <span>Penjualan Tiket Dibuka (Open for Sale)</span>
                </label>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                <button type="submit" disabled={loadingAction} className="btn btn-primary" style={{ flex: 1, padding: 12, justifyContent: 'center' }}>
                  {editingConcert ? 'Simpan Perubahan' : 'Tambah Konser'}
                </button>
                <button type="button" onClick={() => setConcertModalOpen(false)} className="btn btn-outline" style={{ padding: 12 }}>Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* MODAL 2: TICKET CATEGORY FORM MODAL */}
      {/* --------------------------------------------------------------------- */}
      {ticketModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(9,13,22,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
          <div style={{ background: '#1E293B', border: '1px solid #334155', width: '100%', maxWidth: 520, padding: 32, borderRadius: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#F8FAFC' }}>
                {editingTicket ? 'Edit Kategori Tiket' : 'Tambah Kategori Tiket Baru'}
              </h3>
              <button onClick={() => setTicketModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSaveTicket} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Nama Kategori Tiket</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: VIP Front Row / CAT 1 Standing"
                  value={ticketForm.name}
                  onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                  className="input-field"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Tipe Tiket</label>
                  <select
                    value={ticketForm.type}
                    onChange={(e) => setTicketForm({ ...ticketForm, type: e.target.value })}
                    className="input-field"
                    style={{ background: '#0F172A' }}
                  >
                    <option value="FESTIVAL">FESTIVAL (Standing)</option>
                    <option value="SEATED">SEATED (Numbered Seat)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Harga Satuan (Rp)</label>
                  <input
                    type="number"
                    required
                    value={ticketForm.price}
                    onChange={(e) => setTicketForm({ ...ticketForm, price: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              {!editingTicket && (
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Total Kuota Tiket</label>
                  <input
                    type="number"
                    required
                    value={ticketForm.total_quota}
                    onChange={(e) => setTicketForm({ ...ticketForm, total_quota: e.target.value })}
                    className="input-field"
                  />
                </div>
              )}

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Deskripsi & Fasilitas Kategori</label>
                <input
                  type="text"
                  placeholder="Contoh: Termasuk Backstage Pass & Official Merch"
                  value={ticketForm.description}
                  onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                  className="input-field"
                />
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                <button type="submit" disabled={loadingAction} className="btn btn-primary" style={{ flex: 1, padding: 12, justifyContent: 'center' }}>
                  {editingTicket ? 'Simpan Kategori Tiket' : 'Tambah Kategori Tiket'}
                </button>
                <button type="button" onClick={() => setTicketModalOpen(false)} className="btn btn-outline" style={{ padding: 12 }}>Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* MODAL 3: ARTIST FORM MODAL */}
      {/* --------------------------------------------------------------------- */}
      {artistModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(9,13,22,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
          <div style={{ background: '#1E293B', border: '1px solid #334155', width: '100%', maxWidth: 500, padding: 32, borderRadius: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#F8FAFC' }}>
                {editingArtist ? 'Edit Master Artis' : 'Tambah Artis Baru'}
              </h3>
              <button onClick={() => setArtistModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSaveArtist} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Nama Artis / Band</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Dewa 19"
                  value={artistForm.name}
                  onChange={(e) => setArtistForm({ ...artistForm, name: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>URL Foto Profil Artis</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={artistForm.photo_url}
                  onChange={(e) => setArtistForm({ ...artistForm, photo_url: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Biografi Singkat</label>
                <textarea
                  rows={3}
                  value={artistForm.bio}
                  onChange={(e) => setArtistForm({ ...artistForm, bio: e.target.value })}
                  className="input-field"
                />
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                <button type="submit" disabled={loadingAction} className="btn btn-primary" style={{ flex: 1, padding: 12, justifyContent: 'center' }}>
                  {editingArtist ? 'Simpan Profil' : 'Tambah Artis'}
                </button>
                <button type="button" onClick={() => setArtistModalOpen(false)} className="btn btn-outline" style={{ padding: 12 }}>Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* MODAL 4: VENUE FORM MODAL */}
      {/* --------------------------------------------------------------------- */}
      {venueModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(9,13,22,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
          <div style={{ background: '#1E293B', border: '1px solid #334155', width: '100%', maxWidth: 500, padding: 32, borderRadius: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#F8FAFC' }}>
                {editingVenue ? 'Edit Data Venue' : 'Tambah Venue Baru'}
              </h3>
              <button onClick={() => setVenueModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSaveVenue} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Nama Gedung / Venue</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Indonesia Convention Exhibition (ICE BSD)"
                  value={venueForm.name}
                  onChange={(e) => setVenueForm({ ...venueForm, name: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Kota</label>
                <select
                  value={venueForm.city_id}
                  onChange={(e) => setVenueForm({ ...venueForm, city_id: e.target.value })}
                  className="input-field"
                  style={{ background: '#0F172A' }}
                >
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.province})</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Alamat Lengkap</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Jl. BSD Grand Boulevard No.1..."
                  value={venueForm.address}
                  onChange={(e) => setVenueForm({ ...venueForm, address: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Kapasitas Maksimal Penonton</label>
                <input
                  type="number"
                  required
                  value={venueForm.capacity}
                  onChange={(e) => setVenueForm({ ...venueForm, capacity: e.target.value })}
                  className="input-field"
                />
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                <button type="submit" disabled={loadingAction} className="btn btn-primary" style={{ flex: 1, padding: 12, justifyContent: 'center' }}>
                  {editingVenue ? 'Simpan Venue' : 'Tambah Venue'}
                </button>
                <button type="button" onClick={() => setVenueModalOpen(false)} className="btn btn-outline" style={{ padding: 12 }}>Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* MODAL 5: PROMO FORM MODAL */}
      {/* --------------------------------------------------------------------- */}
      {promoModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(9,13,22,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
          <div style={{ background: '#1E293B', border: '1px solid #334155', width: '100%', maxWidth: 520, padding: 32, borderRadius: 24, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#F8FAFC' }}>
                {editingPromo ? 'Edit Voucher Promo' : 'Tambah Voucher Baru'}
              </h3>
              <button onClick={() => setPromoModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSavePromo} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Kode Voucher Promo</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: KONSER100"
                  value={promoForm.code}
                  onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value.toUpperCase() })}
                  className="input-field"
                  style={{ textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Tipe Potongan</label>
                  <select
                    value={promoForm.discount_type}
                    onChange={(e) => setPromoForm({ ...promoForm, discount_type: e.target.value })}
                    className="input-field"
                    style={{ background: '#0F172A' }}
                  >
                    <option value="NOMINAL">Nominal Rupiah (Rp)</option>
                    <option value="PERCENTAGE">Persentase (%)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Nilai Diskon</label>
                  <input
                    type="number"
                    required
                    value={promoForm.discount_value}
                    onChange={(e) => setPromoForm({ ...promoForm, discount_value: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Min Belanja (Rp)</label>
                  <input
                    type="number"
                    required
                    value={promoForm.min_purchase}
                    onChange={(e) => setPromoForm({ ...promoForm, min_purchase: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Kuota Voucher</label>
                  <input
                    type="number"
                    required
                    value={promoForm.quota}
                    onChange={(e) => setPromoForm({ ...promoForm, quota: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Berlaku Sampai (YYYY-MM-DD HH:MM:SS)</label>
                <input
                  type="text"
                  required
                  value={promoForm.valid_until}
                  onChange={(e) => setPromoForm({ ...promoForm, valid_until: e.target.value })}
                  className="input-field"
                />
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
                <input
                  type="checkbox"
                  checked={promoForm.is_active}
                  onChange={(e) => setPromoForm({ ...promoForm, is_active: e.target.checked })}
                />
                <span>Voucher Status Aktif (Bisa Digunakan)</span>
              </label>

              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                <button type="submit" disabled={loadingAction} className="btn btn-primary" style={{ flex: 1, padding: 12, justifyContent: 'center' }}>
                  {editingPromo ? 'Simpan Voucher' : 'Tambah Voucher'}
                </button>
                <button type="button" onClick={() => setPromoModalOpen(false)} className="btn btn-outline" style={{ padding: 12 }}>Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* VERIFICATION MODAL */}
      {/* --------------------------------------------------------------------- */}
      {selectedOrderForVerify && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(9,13,22,0.9)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
          <div style={{ background: '#1E293B', border: '1px solid #334155', width: '100%', maxWidth: 520, padding: 32, borderRadius: 24 }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Verifikasi Bukti Transfer Bank</h3>
            
            <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 16 }}>
              Order ID: <strong style={{ color: '#7C3AED' }}>#{selectedOrderForVerify.order_number}</strong> | Total Transfer: <strong style={{ color: '#22C55E' }}>Rp {Number(selectedOrderForVerify.total_amount).toLocaleString('id-ID')}</strong>
            </p>

            <div style={{ background: '#0F172A', border: '1px solid #334155', borderRadius: 14, padding: 16, marginBottom: 20, textAlign: 'center' }}>
              <img
                src={selectedOrderForVerify.payment_proof?.image_url || 'https://via.placeholder.com/300x400?text=Bukti+Transfer'}
                alt="Resi Proof"
                style={{ maxWidth: '100%', maxHeight: 240, objectFit: 'contain', borderRadius: 8 }}
              />
              <div style={{ fontSize: 13, color: '#94A3B8', marginTop: 10 }}>
                Pengirim: <strong>{selectedOrderForVerify.payment_proof?.sender_account_name || 'Customer'}</strong>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, color: '#94A3B8', display: 'block', marginBottom: 6 }}>Alasan Penolakan (Jika Menolak Resi)</label>
              <input
                type="text"
                placeholder="Resi tidak terbaca / nominal transfer kurang..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="input-field"
              />
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button
                disabled={loadingAction}
                onClick={() => handleVerifyOrder(selectedOrderForVerify.id, 'APPROVED')}
                className="btn btn-primary"
                style={{ flex: 1, padding: 12, justifyContent: 'center' }}
              >
                <Check size={16} /> Approve & Terbitkan Tiket
              </button>
              <button
                disabled={loadingAction}
                onClick={() => handleVerifyOrder(selectedOrderForVerify.id, 'REJECTED')}
                className="btn btn-danger"
                style={{ flex: 1, padding: 12, justifyContent: 'center' }}
              >
                <X size={16} /> Tolak Transfer
              </button>
            </div>
            <button onClick={() => setSelectedOrderForVerify(null)} className="btn btn-outline" style={{ width: '100%', marginTop: 12, justifyContent: 'center' }}>Batal</button>

          </div>
        </div>
      )}

    </div>
  );
}

export default EfferdDashboard2;
