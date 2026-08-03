import React, { useEffect, useState } from 'react';
import { fetchApi } from '../services/api';
import ConcertCard from '../components/ConcertCard';
import { Search, Filter, MapPin, SlidersHorizontal, RefreshCw, Compass } from 'lucide-react';

export default function ExplorePage({ onSelectConcert }) {
  const [concerts, setConcerts] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedSort, setSelectedSort] = useState('date_asc');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function loadCities() {
      try {
        const res = await fetchApi('/cities');
        setCities(res.data || []);
      } catch (err) {
        console.error(err);
      }
    }
    loadCities();
  }, []);

  useEffect(() => {
    async function loadConcerts() {
      setLoading(true);
      try {
        let endpoint = `/concerts?page=${page}&limit=9&sort=${selectedSort}`;
        if (search) endpoint += `&search=${encodeURIComponent(search)}`;
        if (selectedCity) endpoint += `&city_id=${selectedCity}`;
        if (selectedGenre) endpoint += `&genre=${selectedGenre}`;

        const res = await fetchApi(endpoint);
        setConcerts(res.data || []);
        if (res.meta) setTotalPages(res.meta.totalPages || 1);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadConcerts();
  }, [search, selectedCity, selectedGenre, selectedSort, page]);

  const handleResetFilter = () => {
    setSearch('');
    setSelectedCity('');
    setSelectedGenre('');
    setSelectedSort('date_asc');
    setPage(1);
  };

  const genres = ['Musik', 'Pameran', 'Wahana', 'Olahraga', 'Talkshow', 'Pertunjukan'];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 24px' }}>
      
      {/* Page Title Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 900, marginBottom: 6, color: 'inherit' }}>
          Jelajah Acara & Concert
        </h1>
        <p style={{ color: 'var(--text-secondary-light)', fontSize: 14 }}>
          Cari dan temukan tiket acara impianmu berdasarkan lokasi kota, kategori, dan waktu penyelenggaraan.
        </p>
      </div>

      {/* Main Grid Layout: Filter Sidebar (Left) + Concert Grid (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: '270px 1fr', gap: 32, alignItems: 'start' }}>
        
        {/* Filter Sidebar */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--border-light)', borderRadius: 20, padding: 24, display: 'flex', flexDirection: 'column', gap: 20, boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 14, borderBottom: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, color: '#152C8C', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Filter size={16} color="#213FC0" /> Filter Event
            </h3>
            <button onClick={handleResetFilter} style={{ background: 'none', border: 'none', color: '#3259E8', fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              <RefreshCw size={12} /> Reset
            </button>
          </div>

          {/* Search Field */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary-light)', display: 'block', marginBottom: 6 }}>Cari Kata Kunci</label>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: '#64748B' }} />
              <input
                type="text"
                placeholder="Nama konser / lokasi..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="input-field"
                style={{ paddingLeft: 36, fontSize: 13, height: 42 }}
              />
            </div>
          </div>

          {/* City Filter */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary-light)', display: 'block', marginBottom: 6 }}>Lokasi Kota</label>
            <select
              value={selectedCity}
              onChange={(e) => { setSelectedCity(e.target.value); setPage(1); }}
              className="input-field"
              style={{ fontSize: 13, height: 42 }}
            >
              <option value="">Semua Kota</option>
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary-light)', display: 'block', marginBottom: 6 }}>Kategori Event</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button
                onClick={() => { setSelectedGenre(''); setPage(1); }}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  textAlign: 'left',
                  border: 'none',
                  background: selectedGenre === '' ? '#213FC0' : 'rgba(0,0,0,0.03)',
                  color: selectedGenre === '' ? '#FFF' : 'inherit',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                Semua Kategori
              </button>
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => { setSelectedGenre(g); setPage(1); }}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 10,
                    fontSize: 13,
                    fontWeight: 600,
                    textAlign: 'left',
                    border: 'none',
                    background: selectedGenre === g ? '#213FC0' : 'rgba(0,0,0,0.03)',
                    color: selectedGenre === g ? '#FFF' : 'inherit',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Sort By */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary-light)', display: 'block', marginBottom: 6 }}>Urutkan Berdasarkan</label>
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="input-field"
              style={{ fontSize: 13, height: 42 }}
            >
              <option value="date_asc">Tanggal Terdekat</option>
              <option value="price_asc">Harga Terendah</option>
              <option value="price_desc">Harga Tertinggi</option>
            </select>
          </div>

        </div>

        {/* Concert Results Grid */}
        <div>
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="shimmer" style={{ height: 340, borderRadius: 20 }} />
              ))}
            </div>
          ) : concerts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 48, background: '#FFFFFF', borderRadius: 20, border: '1px solid var(--border-light)' }}>
              <Compass size={40} color="#64748B" style={{ marginBottom: 12 }} />
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Tidak Ada Konser yang Sesuai</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary-light)', marginBottom: 16 }}>Silakan atur ulang kata kunci atau filter pencarian Anda.</p>
              <button onClick={handleResetFilter} className="btn btn-primary">Reset Filter</button>
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24, marginBottom: 32 }}>
                {concerts.map((concert) => (
                  <ConcertCard
                    key={concert.id}
                    concert={concert}
                    onSelect={onSelectConcert}
                  />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
                  <button
                    disabled={page === 1}
                    onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                    className="btn btn-outline"
                    style={{ opacity: page === 1 ? 0.5 : 1, padding: '8px 16px', fontSize: 13 }}
                  >
                    Sebumnya
                  </button>
                  <span style={{ fontSize: 14, fontWeight: 700, padding: '0 12px' }}>
                    Halaman {page} dari {totalPages}
                  </span>
                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                    className="btn btn-outline"
                    style={{ opacity: page === totalPages ? 0.5 : 1, padding: '8px 16px', fontSize: 13 }}
                  >
                    Selanjutnya
                  </button>
                </div>
              )}
            </>
          )}
        </div>

      </div>

    </div>
  );
}
