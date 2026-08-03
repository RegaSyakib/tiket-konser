# Design System & UI/UX Architecture Document
## ConcertHub — Platform Pemesanan Tiket Konser Berbasis Web & Mobile

---

## 1. Tech Stack & Architecture Overview

- **Web Frontend**: React (Vite / React 18+), TailwindCSS / Vanilla CSS Token System, Lucide Icons, Framer Motion.
- **Mobile Frontend**: React Native (Expo / React Native CLI), React Native Reanimated, NativeWind / StyleSheet Tokens.
- **Backend API**: Next.js (App Router / Pages Router) REST API Routes.
- **Database Layer**: MySQL2 with Prisma ORM / Raw MySQL Driver.
- **Design Aesthetic**: Modern Minimalist, Glassmorphism UI, Soft Shadows, Dynamic Dark/Light Mode, Rounded Corners, Smooth Micro-animations (Non-AI Generated Aesthetic).

---

## 2. Design Tokens & Core Styling Guide

### 2.1 Color Palette

```
  ┌────────────────────────────────────────────────────────┐
  │                   PRIMARY & SECONDARY                  │
  ├──────────────────────────┬─────────────────────────────┤
  │ Primary (Violet)         │ #7C3AED                     │
  │ Primary Hover / Dark     │ #6D28D9                     │
  │ Primary Soft / Glow      │ rgba(124, 58, 237, 0.15)    │
  ├──────────────────────────┼─────────────────────────────┤
  │ Secondary (Cyan)         │ #06B6D4                     │
  │ Secondary Hover / Dark   │ #0891B2                     │
  │ Secondary Soft           │ rgba(6, 182, 212, 0.15)     │
  └──────────────────────────┴─────────────────────────────┘

  ┌────────────────────────────────────────────────────────┐
  │                    SEMANTIC COLORS                     │
  ├──────────────────────────┬─────────────────────────────┤
  │ Success (Green)          │ #22C55E                     │
  │ Warning (Amber)          │ #F59E0B                     │
  │ Danger (Red)             │ #EF4444                     │
  └──────────────────────────┴─────────────────────────────┘

  ┌────────────────────────────────────────────────────────┐
  │                 THEME BACKGROUND & SURFACE             │
  ├──────────────────────────┬─────────────────────────────┤
  │ Light Background         │ #F8FAFC (Slate 50)          │
  │ Light Surface / Card     │ #FFFFFF                     │
  │ Light Border             │ #E2E8F0 (Slate 200)         │
  │ Light Text Primary       │ #0F172A (Slate 900)         │
  │ Light Text Secondary     │ #64748B (Slate 500)         │
  ├──────────────────────────┼─────────────────────────────┤
  │ Dark Background          │ #0F172A (Slate 900)         │
  │ Dark Surface / Card      │ #1E293B (Slate 800)         │
  │ Dark Glass Backdrop      │ rgba(30, 41, 59, 0.75)      │
  │ Dark Border              │ #334155 (Slate 700)         │
  │ Dark Text Primary        │ #F8FAFC (Slate 50)          │
  │ Dark Text Secondary      │ #94A3B8 (Slate 400)         │
  └──────────────────────────┴─────────────────────────────┘
```

### 2.2 Glassmorphism & Effects
- **Glass Panel (Dark)**: `background: rgba(30, 41, 59, 0.70); backdrop-filter: blur(16px) saturate(180%); border: 1px solid rgba(255, 255, 255, 0.08);`
- **Glass Panel (Light)**: `background: rgba(255, 255, 255, 0.75); backdrop-filter: blur(16px) saturate(180%); border: 1px solid rgba(0, 0, 0, 0.05);`
- **Glow Shadow**: `box-shadow: 0 10px 30px -10px rgba(124, 58, 237, 0.3);`
- **Soft Card Shadow**: `box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04);`
- **Border Radius**: 
  - Small (`rounded-sm`): 6px
  - Medium (`rounded-md`): 12px
  - Large (`rounded-lg`): 18px
  - Pill (`rounded-full`): 9999px

---

## 3. Complete Design System Components

### 3.1 Typography
- **Primary Font Family**: `Inter`, sans-serif.
- **Hierarchy & Scale**:
  - `Display Title (H1)`: 36px (Mobile) / 48px (Desktop) | Bold (700) | Line-height: 1.15
  - `Section Header (H2)`: 28px (Mobile) / 36px (Desktop) | SemiBold (600) | Line-height: 1.2
  - `Subsection Header (H3)`: 20px (Mobile) / 24px (Desktop) | SemiBold (600) | Line-height: 1.3
  - `Card Title (H4)`: 16px (Mobile) / 18px (Desktop) | Medium (500) | Line-height: 1.4
  - `Body Regular`: 14px / 16px | Regular (400) | Line-height: 1.6
  - `Body Small / Muted`: 12px / 14px | Regular (400) | Line-height: 1.5
  - `Caption & Badge`: 11px / 12px | SemiBold (600) | Letter-spacing: 0.05em | Uppercase

### 3.2 Spacing System
Menggunakan 8-pt grid system standard:
- `xs`: 4px | `sm`: 8px | `md`: 16px | `lg`: 24px | `xl`: 32px | `2xl`: 48px | `3xl`: 64px

### 3.3 Button Component
- **Primary Button**: Background `#7C3AED`, Text `#FFFFFF`, Gradient hover overlay, micro-scale transition (`transform: scale(0.98)` saat dipencet). Radius `rounded-xl` (12px).
- **Secondary Button**: Background `#06B6D4`, Text `#FFFFFF`, Soft cyan shadow glow.
- **Outline / Glass Button**: Transparent background, border 1px `Primary` / `Border`, hover backdrop glass glow.
- **Danger Button**: Background `#EF4444`, Text `#FFFFFF` untuk aksi konfirmasi hapus / batalkan.
- **Disabled State**: Opacity 0.4, cursor `not-allowed`, filter grayscale(40%).
- **Sizes**:
  - Small: Height 36px, Padding 0 12px, Font 13px
  - Medium: Height 44px, Padding 0 20px, Font 15px
  - Large: Height 52px, Padding 0 28px, Font 16px (digunakan pada CTA Checkout)

### 3.4 Card Component
- **Standard Concert Card**:
  - Rasio Poster: 16:9 atau 4:3 gambar banner resolusi tinggi.
  - Hover Effect: Banner mendaki perlahan (`scale(1.05)`), border menyala halus dengan aksen violet `#7C3AED`.
  - Floating Badge: Status Kuota (misal: "Low Stock") di pojok kiri atas poster.
  - Heart Icon (Favorite): Pojok kanan atas poster dengan efek animasi pop saat di-tap.
  - Content Body: Nama Konser (Bold), Tanggal & Jam dengan Icon Kalender, Venue & Kota dengan Icon Map-Pin, dan Tag Harga ("Mulai Rp 250.000").

### 3.5 Navbar Component (Web)
- **Sticky Glass Header**: `position: sticky; top: 0; z-index: 50;` dengan backdrop blur `16px`.
- **Elemen Navbar**:
  - Kiri: Logo **ConcertHub** (Teks bercetak tebal + Icon Waveform / Ticket berwarna `#7C3AED`).
  - Tengah: Navigasi link (Home, Concerts, Artists, Venues, About). Hover underline animasi `#7C3AED`.
  - Kanan: Bar Pencarian Ringkas, Toggle Light/Dark Mode (Icon Sun/Moon), Tombol Login/Register ATAU Menu Profil User dengan Avatar Drodown.

### 3.6 Sidebar Component (Web Admin)
- **Collapsible Glass Sidebar**: Width 260px (Expanded) / 80px (Collapsed).
- **Header**: Logo Admin ConcertHub + Badges `ADMIN PORTAL`.
- **Navigation Group**:
  - Main: Dashboard, Analytics.
  - Management: Concerts, Artists, Venues, Cities, Ticket Categories, Promos.
  - Transactions: View Orders, Verify Payments.
- **Active Item State**: Background `#7C3AED` dengan opacity 15%, teks dan icon menyala `#7C3AED` dengan garis batas indikator di sisi kiri.

### 3.7 Bottom Navigation (Mobile Customer)
- **Floating Glass Bar**: Melayang 16px di atas layar bawah seluler dengan sudut `rounded-full` (24px).
- **5 Nav Menu Item**:
  1. `Home` (Icon: House)
  2. `Explore` (Icon: Compass)
  3. `Favorites` (Icon: Heart)
  4. `Tickets` (Icon: Ticket / Order)
  5. `Profile` (Icon: User)
- **Active State**: Icon & Teks membesar sedikit dengan warna `#7C3AED` dan dot indikator menyala di bawah icon.

### 3.8 Modal Component
- **Overlays**: Dark semi-transparent backdrop (`rgba(15, 23, 42, 0.6)`) dengan `backdrop-filter: blur(8px)`.
- **Container**: `rounded-2xl` (20px), animasi masuk pop-up smooth (`scale 0.95 -> 1.0`, opacity `0 -> 1`).
- **Structure**: Header dengan tombol Close (X), Scrollable Content Body, dan Fixed Footer Action (Cancel vs Confirm Button).

### 3.9 Drawer Component
- **Slide-over Panel**: Geser dari kanan (Web Filter / Detail Quickview) atau dari bawah (Mobile Bottom Sheet).
- **Mobile Bottom Sheet**: Sudut atas `rounded-t-3xl`, drag handle pill indicator di tengah atas untuk mempermudah swipe-down close.

### 3.10 Form & Input Component
- **Text Input / Select / Textarea**:
  - Normal State: Background light `#FFFFFF` / dark `#1E293B`, Border 1px `#E2E8F0` / `#334155`, Radius `rounded-xl` (12px), Padding 12px 16px.
  - Focus State: Border 1px `#7C3AED`, Ring Glow `0 0 0 3px rgba(124, 58, 237, 0.2)`.
  - Error State: Border 1px `#EF4444`, Teks pesan kesalahan berwarna `#EF4444` di bawah input.
- **Floating Label & Icon Support**: Prefix icon di dalam input (seperti Icon Search, Lock, Mail).

### 3.11 Table & Pagination Component (Web Admin)
- **Table Design**:
  - Header: Background muted slate, Teks uppercase bold 12px.
  - Row: Alternate zebra striping / border bawah tipis 1px, hover highlight slate.
  - Action Column: Dropdown menu / Icon Action (Eye, Edit, Trash, Checkmark).
- **Pagination**:
  - Info: "Showing 1-10 of 120 entries".
  - Controls: First, Prev, Page Numbers (1, 2, 3, ...), Next, Last. Active page `#7C3AED`.

### 3.12 Badge Component
- **Status Badges**:
  - `PAID / VERIFIED`: Background `#22C55E` (15% opacity), Text `#22C55E`, Border 1px `#22C55E`.
  - `PENDING`: Background `#F59E0B` (15% opacity), Text `#F59E0B`.
  - `REJECTED / CANCELLED`: Background `#EF4444` (15% opacity), Text `#EF4444`.
  - `LOW STOCK`: Background `#EF4444`, Text `#FFFFFF` (Pill solid).

### 3.13 Toast & Notification Component
- **Position**: Pojok kanan atas (Web Desktop) / Top Center Melayang (Mobile).
- **Variants**: Success (Icon Checkmark hijau), Error (Icon Alert merah), Info (Icon Bell cyan).
- **Animation**: Slide-in dari kanan/atas dengan auto-dismiss timer bar di bagian bawah toast.

### 3.14 Dialog Component
- **Confirmation Alert**: Dialog keputusan kritikal (misal: penolakan bukti bayar atau penghapusan konser) dengan Icon Warning besar, deskripsi konsekuensi, dan 2 tombol action tegas (Batal vs Ya, Lanjutkan).

### 3.15 Avatar Component
- **Variants**: Circle `rounded-full` dengan ring border 2px `#7C3AED`.
- **Fallback**: Inisial nama (misal: "Budi Santoso" -> "BS") dengan background gradasi violet-cyan.

### 3.16 Skeleton Loading & Shimmer
- **Shimmer Animation**: Efek linier gradasi bergerak dari kiri ke kanan (`background: linear-gradient(90deg, slate-800, slate-700, slate-800)`).
- **Skeleton Elements**: Bone replacement untuk Banner Poster (16:9 rect), Title Line (rounded rect), dan Price Badge.

### 3.17 Empty State Component
- **Visual**: Ilustrasi minimalis / Icon besar (misal: Icon Ticket X / Search X) dalam nuansa muted.
- **Text**: Header ("Tidak ada konser ditemukan"), Subtext penjelas ("Coba ubah kata kunci atau filter pencarian Anda").
- **CTA Button**: Tombol "Reset Filter" atau "Jelajahi Konser".

### 3.18 Loading State Component
- **Spinner**: Dual-ring spinner berputar melingkar dengan aksen `#7C3AED` dan `#06B6D4`.
- **Page Overlay Loader**: Glassmorphism backdrop dengan logo ConcertHub berdenyut (*pulse animation*).

### 3.19 Error State Component
- **Visual**: Ilustrasi gangguan koneksi / 404 / 500 error.
- **Action**: Tombol "Coba Lagi" (Retry) atau "Kembali ke Beranda".

---

## 4. Responsiveness Strategy

```
  ┌────────────────────────────────────────────────────────┐
  │                 RESPONSIVE BREAKPOINTS                 │
  ├──────────────────┬─────────────────────────────────────┤
  │ Mobile (sm)      │ < 640px                             │
  │ Tablet (md)      │ 640px - 1024px                      │
  │ Desktop (lg/xl)  │ > 1024px (Max Container 1280px)     │
  └──────────────────┴─────────────────────────────────────┘
```

- **Desktop (> 1024px)**: Grid 3 atau 4 kolom untuk daftar konser, sidebar penuh untuk admin, navbar horizontal lengkap dengan pencarian cepat.
- **Tablet (640px - 1024px)**: Grid 2 kolom untuk konser, navbar menyusut dengan Hamburger Drawer Menu, sidebar admin dapat dilipat (*collapsible*).
- **Mobile (< 640px)**: Grid 1 kolom penuh, Bottom Navigation melayang, checkout wizard bertahap (*step-by-step sheet*), tombol CTA utama ditempatkan *sticky* di bagian paling bawah layar (*sticky bottom CTA*).

---

## 5. Page-by-Page Wireframe & UX Architecture

### 5.1 Landing Page (Customer Web & Mobile)
- **Hero Section**: 
  - Carousel Banner resolusi tinggi menampilkan konser headliner terpopuler.
  - Overlay Glass Card dengan headline: *"Rasakan Sensasi Konser Musik Impianmu secara Live"*.
  - Widget Pencarian Cepat (Input Nama Konser/Artis, Select Kota, Select Genre) dengan tombol *Search*.
- **Countdown Banner Section**:
  - Live Countdown timer menuju konser terbesar bulan ini (Hari, Jam, Menit, Detik berdetak real-time).
- **Featured Categories**:
  - Filter chips genre (Pop, Rock, Jazz, EDM, Indie, K-Pop) dengan icon menarik.
- **Popular Concerts Grid**:
  - Section title: *"Konser Paling Populer"* dengan badge HOT.
  - Grid 4 card konser lengkap dengan indikator *Ticket Sold Progress Bar* (misal: "85% Terjual").
- **Upcoming Concerts Section**:
  - Carousel konser berdasarkan urutan tanggal terdekat.
- **Event Gallery & Testimonial**:
  - Masonry grid foto dokumentasi keseruan konser sebelumnya.
- **Footer**:
  - Tautan navigasi, social media, metode pembayaran, T&C, dan kontak organizer.

### 5.2 Concert List / Explore Page
- **Top Header Bar**: Search bar besar dengan fitur *auto-complete suggestions*.
- **Filter Sidebar / Drawer**:
  - Filter berdasarkan Kota (Jakarta, Bandung, Surabaya, Bali, dll).
  - Filter Rentang Harga (Range Slider).
  - Filter Kategori Kursi (VIP, Festival, CAT).
  - Filter Tanggal Event (Date Picker).
- **Main Concert Grid**:
  - Baris penataan (Sorting: "Harga Terendah", "Tanggal Terdekat", "Paling Populer").
  - Tampilan grid card responsif.
  - Pagination / Infinite Scroll loader.

### 5.3 Concert Detail Page
- **Hero Banner Header**: Gambar banner konser lebar penuh dengan gradient dark vignette overlay.
- **Header Overview**:
  - Title Konser (H1), Nama Artis Main Stage, Badge Status (Misal: "Tickets Available" atau "Low Stock").
  - Tombol *Share Event* (WA, Copy Link) dan Tombol *Add to Wishlist / Favorite* (Heart icon).
- **Content Grid (2 Kolom di Desktop)**:
  - **Kolom Kiri (Detail & Info)**:
    - Widget Countdown Timer besar menuju hari-H.
    - Tab Navigasi: `Deskripsi`, `Line-up Artis`, `Denah Venue & Map`, `FAQ & T&C`.
    - **Google Maps Embed Section**: Peta lokasi venue interaktif + tombol "Buka Google Maps".
    - **FAQ Accordion**: Pertanyaan umum seputar usia minimum, gate open, & penukaran wristband.
  - **Kolom Kanan (Sticky Ticket Booking Card)**:
    - Card Glassmorphism melayang melingkupi pilihan Kategori Tiket.
    - Daftar Kategori (misal: VIP - Rp 1.500.000, CAT 1 - Rp 850.000, Festival - Rp 500.000).
    - Indikator sisa kuota per kategori (*"Tersisa 8 tiket lagi!"*).
    - Selector Kuantitas Tiket (+ / -) maks 5 tiket.
    - Tombol CTA Utama: **"Beli Tiket Sekarang"**.

### 5.4 Checkout Page
- **Progress Stepper Bar**: `1. Pilih Tiket` ➔ `2. Data Pemegang` ➔ `3. Pembayaran` ➔ `4. Selesai`.
- **Holding Time Alert Banner**:
  - Countdown Banner Merah/Amber: *"Selesaikan pemesanan dalam [14:59] menit sebelum kuota dilepas"*.
- **Form Data Pemegang Tiket**:
  - Form per tiket (Nama Lengkap sesuai KTP, Nomor KTP/Identitas, Email, Nomor HP).
- **Voucher Promo Section**:
  - Input kode voucher + Tombol "Gunakan". Tampilan potongan harga instan jika kode valid.
- **Order Summary Card**:
  - Breakdown: Harga Tiket x Qty, Diskon Voucher, Biaya Layanan, Kode Unik Transfer.
  - Total Pembayaran (Font H2 Bold `#7C3AED`).
- **CTA Button**: **"Lanjut ke Pembayaran"**.

### 5.5 Payment Page
- **Payment Method & Transfer Info**:
  - Tampilan Rekening Bank Transfer Resmi ConcertHub (Nama Bank, Nomor Rekening + Tombol "Salin No Rek", Atas Nama).
  - Petunjuk Langkah Transfer via ATM / Mobile Banking.
- **Upload Payment Proof Form**:
  - Drag-and-drop zone foto resi/bukti bayar (Preview gambar yang diunggah, tombol "Ganti Berkas").
  - Input Nama Pemilik Rekening Pengirim.
- **CTA Action**: **"Kirim Bukti Pembayaran"**.

### 5.6 History / Order History Page
- **Tab Status Transaksi**: `Semua`, `Menunggu Verifikasi`, `Berhasil (Paid)`, `Dibatalkan`.
- **Order Card List**:
  - Informasi Nomor Order (misal: `#CH-88291`), Tanggal Transaksi, Gambar Konser, Jumlah Tiket.
  - Status Badge (Warna Kuning untuk Pending, Hijau untuk Paid, Merah untuk Rejected).
- **Action Buttons**:
  - Jika Pending: Tombol "Upload Bukti Bayar" / "Lihat Status".
  - Jika Paid: Tombol **"Tampilkan QR / Download E-Ticket"**.

### 5.7 Profile Page
- **User Header**: Avatar lingkar besar dengan tombol edit foto, Nama Lengkap, Email, Nomor HP, Badge "Customer Verified".
- **Tab Settings**:
  - `Edit Profil`: Ubah Nama, No HP, Alamat.
  - `Keamanan`: Form Ganti Password (Password Lama, Password Baru, Konfirmasi).
  - `Wishlist`: Grid konser yang pernah ditandai favorit.
  - `Keluar (Logout)`: Tombol Danger dengan modal konfirmasi.

### 5.8 Dashboard Admin Page
- **Summary Metrics Cards (4 Stat Card Upper Row)**:
  1. Total Pendapatan (Rp) + % Kenaikan vs Bulan Lalu.
  2. Total Tiket Terjual + Progress Bar.
  3. Transaksi Pending Verifikasi (Badge Amber mencolok).
  4. Total Konser Aktif.
- **Recent Orders Table**: 5 Transaksi terbaru yang masuk.
- **Quick Action Bar**: Tombol "+ Tambah Konser Baru", "+ Buat Voucher Promo".

### 5.9 Analytics Page (Admin)
- **Chart Penjualan Tiket (Area / Bar Chart)**: Tren penjualan tiket harian/mingguan per konser.
- **Chart Pendapatan (Line Chart)**: Grafik pertumbuhan omzet platform.
- **Kategori Kursi Terlaris (Donut Chart)**: Persentase penjualan (VIP vs CAT 1 vs Festival).
- **Export Filter**: Filter berdasarkan rentang tanggal & tombol **"Export to CSV / Excel"**.

### 5.10 Management Concert Page (Admin)
- **Toolbar Top Bar**: Search konser, Filter Status (Draft, Active, Closed), Tombol **"+ Tambah Konser"**.
- **Data Table / Card Grid Konser**:
  - Columns: Banner, Judul Konser, Artis, Tanggal, Venue, Total Kuota, Status, Toggle Sale (On/Off), Action (Edit, Delete).
- **Modal Add/Edit Concert**: Form bertahap memasukkan metadata konser, unggah gambar banner, dan penetapan status.

### 5.11 Management Artist Page (Admin)
- **Artist Grid List**: Card profil artis (Foto lingkaran, Nama Artis, Genre Musik, Jumlah Konser Terkait).
- **Modal Add/Edit Artist**: Form Nama, Bio Singkat, Foto Profil, dan Tautan Media Sosial.

### 5.12 Management Venue & City Page (Admin)
- **Venue List Table**: Nama Venue, Kota, Kapasitas Total, Link Google Maps Embed, Action.
- **Modal Add/Edit Venue**: Input koordinat/embed iframe peta Google Maps untuk integrasi lokasi detail konser.

### 5.13 Management Ticket Category & Promo Page (Admin)
- **Ticket Category Manager**:
  - Penetapan Kategori Kursi per Konser (Nama Kategori, Harga Normal, Harga Presale/Early Bird, Jumlah Kuota).
- **Promo Voucher Manager**:
  - Tabel Kode Voucher, Besaran Diskon (Nominal / Persen), Kuota Penggunaan, Tanggal Kadaluarsa, Status Aktif.

---
*Dokumen Design System & UI/UX Architecture ConcertHub ini menjadi panduan baku desain visual dan struktur komponen frontend.*
