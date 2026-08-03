# Project Task Roadmap & Jira Sprint Backlog
## ConcertHub — Platform Pemesanan Tiket Konser Berbasis Web & Mobile

---

## 📌 Sprint & Phase Structure Overview

- **Sprint 1 (Phase 1 & Phase 2)**: Planning & Database Infrastructure
- **Sprint 2 (Phase 3)**: Core Backend API Development
- **Sprint 3 (Phase 4 - Part 1)**: Web React Customer Portal
- **Sprint 4 (Phase 4 - Part 2)**: Web React Admin Portal
- **Sprint 5 (Phase 5)**: React Native Mobile Application
- **Sprint 6 (Phase 6)**: Comprehensive End-to-End Testing & Security Audit
- **Sprint 7 (Phase 7)**: ERD & Final Database Documentation *(Wajib dikerjakan paling akhir setelah seluruh development selesai)*

---

## Phase 1: Planning

- [x] **TSK-P1-01: Setup Project Structure**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Membuat struktur direktori utama Monorepo / Multi-folder project untuk Backend (`apps/backend`), Web (`apps/web`), dan Mobile (`apps/mobile`).
  - **Dependency**: None
  - **Acceptance Criteria**: Folder workspace terstruktur dengan file `package.json` root dan konfigurasi workspace.
  - **Estimated Time**: 2 Hours

- [x] **TSK-P1-02: Setup Repository & Git Strategy**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Inisialisasi Git repository, konfigurasi `.gitignore` komprehensif, dan setup Git hooks (Husky & Lint-staged).
  - **Dependency**: TSK-P1-01
  - **Acceptance Criteria**: Repository terhubung ke remote Git dengan `.gitignore` yang mengecualikan node_modules, build artifacts, dan `.env`.
  - **Estimated Time**: 1 Hour

- [x] **TSK-P1-03: Setup Branching Strategy**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Mengatur aturan branch Git (`main`, `development`, `feature/*`, `bugfix/*`) serta aturan Protection Rule pada branch `main`.
  - **Dependency**: TSK-P1-02
  - **Acceptance Criteria**: Branching model ditetapkan dan branch protection aktif.
  - **Estimated Time**: 1 Hour

- [x] **TSK-P1-04: Setup Environment Variables Template**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Membuat berkas `.env.example` untuk environment lokal, staging, dan produksi (DB Host, DB User, JWT Secret, App Port, Upload Storage Path).
  - **Dependency**: TSK-P1-01
  - **Acceptance Criteria**: File `.env.example` terdokumentasikan dengan lengkap untuk seluruh servis.
  - **Estimated Time**: 1 Hour

---

## Phase 2: Database

> **ATURAN WAJIB**: Phase 2 harus selesai 100% dan dites sebelum melanjut ke Phase 3.

- [x] **TSK-DB-01: Design Conceptual & Schema Database Draft**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Merancang skema tabel MySQL2 (Users, Artists, Venues, Cities, Concerts, Ticket_Categories, Promos, Orders, Order_Items, Payment_Proofs, Notifications).
  - **Dependency**: Phase 1 Selesai
  - **Acceptance Criteria**: Skema tabel SQL konseptual disetujui tanpa missing attributes.
  - **Estimated Time**: 4 Hours

- [x] **TSK-DB-02: DDL Script & Membuat Seluruh Tabel Database**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Eksekusi script DDL penjelas `CREATE TABLE` pada instance MySQL2.
  - **Dependency**: TSK-DB-01
  - **Acceptance Criteria**: Seluruh 11+ tabel database terbuat di MySQL2 tanpa error syntax.
  - **Estimated Time**: 4 Hours

- [x] **TSK-DB-03: Setup Foreign Key & Relasi Schema**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Mendefinisikan Foreign Key relasi (e.g. `concerts.venue_id` -> `venues.id`, `orders.user_id` -> `users.id`) dengan ON DELETE / ON UPDATE rules.
  - **Dependency**: TSK-DB-02
  - **Acceptance Criteria**: Integrity constraint antar tabel terikat secara benar di MySQL database engine.
  - **Estimated Time**: 3 Hours

- [x] **TSK-DB-04: Setup Constraints & Enum Validations**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Menambahkan UNIQUE constraints (e.g. `users.email`, `promos.code`), NOT NULL rules, CHECK constraints harga > 0, dan ENUM status order (`PENDING`, `PAID`, `REJECTED`, `CANCELLED`).
  - **Dependency**: TSK-DB-03
  - **Acceptance Criteria**: Data yang melanggar aturan constraint ditolak otomatis oleh MySQL.
  - **Estimated Time**: 2 Hours

- [x] **TSK-DB-05: Database Indexing & Query Optimization Setup**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Menambahkan Index pada kolom pencarian intensif (e.g. `concerts.title`, `concerts.city_id`, `orders.status`, `users.email`).
  - **Dependency**: TSK-DB-04
  - **Acceptance Criteria**: Query pencarian dan join berjalan di bawah 10ms pada sampel data.
  - **Estimated Time**: 2 Hours

- [x] **TSK-DB-06: Database Seeding (Dummy Data Generator)**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Membuat script seeder SQL / JS untuk mengisi data sampel (1 Admin, 3 Customer, 5 Artis, 3 Venue, 5 Konser, 15 Kategori Tiket, 3 Voucher Promo).
  - **Dependency**: TSK-DB-05
  - **Acceptance Criteria**: Database terisi dummy data valid yang siap digunakan untuk testing backend.
  - **Estimated Time**: 4 Hours

- [x] **TSK-DB-07: Testing & Verification Database**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Uji coba query CRUD dasar, periksa constraint violation, dan pastikan relasi antar-tabel berjalan stabil.
  - **Dependency**: TSK-DB-06
  - **Acceptance Criteria**: Seluruh unit test database lulus 100%.
  - **Estimated Time**: 3 Hours

---

## Phase 3: Backend (Next.js REST API)

> **ATURAN WAJIB**: Phase 3 harus selesai 100% dan dites sebelum melanjut ke Phase 4.

- [x] **TSK-BE-01: Setup Next.js API Engine & Connection Driver**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Inisialisasi Next.js App Router API Routes dan konfigurasi pool koneksi MySQL2.
  - **Dependency**: Phase 2 Selesai
  - **Acceptance Criteria**: Server API Next.js berjalan di port 5000 / 3000 dan dapat melakukan query `SELECT 1` ke MySQL2.
  - **Estimated Time**: 3 Hours

- [x] **TSK-BE-02: Setup Architecture & Folder Layout**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Menyusun arsitektur bertingkat: `/controllers`, `/services`, `/repositories`, `/middlewares`, `/utils`, `/validators`.
  - **Dependency**: TSK-BE-01
  - **Acceptance Criteria**: Kode terstruktur rapi sesuai prinsip Clean Architecture.
  - **Estimated Time**: 2 Hours

- [x] **TSK-BE-03: Authentication & Password Hashing Service**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Implementasi registrasi pengguna baru dan hashing password aman menggunakan `bcryptjs`.
  - **Dependency**: TSK-BE-02
  - **Acceptance Criteria**: Password tersimpan dalam format hash terenkripsi di DB.
  - **Estimated Time**: 3 Hours

- [x] **TSK-BE-04: JWT Token Generator & Authentication Service**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Membuat service pembuatan JWT Access Token & Refresh Token saat login berhasil.
  - **Dependency**: TSK-BE-03
  - **Acceptance Criteria**: Login mengembalikan response token JWT berjangka waktu (expired).
  - **Estimated Time**: 3 Hours

- [x] **TSK-BE-05: Middleware Authorization & Role Guards (RBAC)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Implementasi middleware pengecekan JWT Bearer Header dan pembatasan hak akses role Admin vs Customer.
  - **Dependency**: TSK-BE-04
  - **Acceptance Criteria**: Request tanpa token ditolak (401 Unauthorized), request customer ke endpoint admin ditolak (403 Forbidden).
  - **Estimated Time**: 4 Hours

- [x] **TSK-BE-06: File Upload Engine (Image & Media)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Menyiapkan handler multer/formidable untuk upload poster konser, foto artis, dan foto profil.
  - **Dependency**: TSK-BE-02
  - **Acceptance Criteria**: Gambar berhasil diunggah ke storage lokal/S3 dan mengembalikan URL file statis.
  - **Estimated Time**: 4 Hours

- [x] **TSK-BE-07: Upload Payment Proof API Endpoint**
  - **Priority**: High
  - **Status**: Done
  - **Description**: API khusus pengunggahan berkas bukti transfer bank oleh customer beserta pengubahan status order menjadi `PENDING_VERIFICATION`.
  - **Dependency**: TSK-BE-06
  - **Acceptance Criteria**: Bukti bayar tersimpan dan terelasi dengan Order ID terkait.
  - **Estimated Time**: 3 Hours

- [x] **TSK-BE-08: CRUD Artist API Endpoint**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: API CRUD data Artis (GET all, GET by ID, POST create, PUT update, DELETE).
  - **Dependency**: TSK-BE-05
  - **Acceptance Criteria**: Endpoint CRUD artis berfungsi penuh khusus untuk role Admin.
  - **Estimated Time**: 4 Hours

- [x] **TSK-BE-09: CRUD Venue API Endpoint**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: API CRUD Venue tempat konser beserta embed koordinat Google Maps.
  - **Dependency**: TSK-BE-05
  - **Acceptance Criteria**: Endpoint CRUD venue berfungsi penuh.
  - **Estimated Time**: 3 Hours

- [x] **TSK-BE-10: CRUD City API Endpoint**
  - **Priority**: Low
  - **Status**: Done
  - **Description**: API CRUD Master Data Kota penyelenggaraan.
  - **Dependency**: TSK-BE-05
  - **Acceptance Criteria**: Endpoint CRUD kota berfungsi penuh.
  - **Estimated Time**: 2 Hours

- [x] **TSK-BE-11: CRUD Concert API Endpoint**
  - **Priority**: High
  - **Status**: Done
  - **Description**: API CRUD Konser (Termasuk filter kota, genre, harga, sorting, dan detail konser beserta line-up artis).
  - **Dependency**: TSK-BE-08, TSK-BE-09
  - **Acceptance Criteria**: Katalog konser dapat ditampilkan publik dan dikelola penuh oleh admin.
  - **Estimated Time**: 6 Hours

- [x] **TSK-BE-12: CRUD Ticket Category & Quota Management API**
  - **Priority**: High
  - **Status**: Done
  - **Description**: API pengelola kategori tiket per konser, penetapan harga (Early Bird / Regular), dan penyesuaian kuota.
  - **Dependency**: TSK-BE-11
  - **Acceptance Criteria**: Kategori tiket terikat pada konser dan kuota dapat diperbarui secara atomic.
  - **Estimated Time**: 4 Hours

- [x] **TSK-BE-13: CRUD Promo Voucher API Endpoint**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: API pembuatan dan validasi kode promo (diskon nominal/persen, min transaksi, kuota voucher).
  - **Dependency**: TSK-BE-05
  - **Acceptance Criteria**: Voucher promo dapat di-validate di halaman checkout dan memotong total bayar.
  - **Estimated Time**: 4 Hours

- [x] **TSK-BE-14: CRUD Order & Holding Seat Engine API**
  - **Priority**: High
  - **Status**: Done
  - **Description**: API transaksi pembuatan order, reservasi kuota sementara (15 menit holding time timer), pengisian data pemegang tiket, dan kalkulasi total.
  - **Dependency**: TSK-BE-12, TSK-BE-13
  - **Acceptance Criteria**: Order berhasil dibuat, kuota tiket di-lock sementara 15 menit, dan otomatis rilis jika kedaluwarsa.
  - **Estimated Time**: 8 Hours

- [x] **TSK-BE-15: Payment Verification & E-Ticket Generation API**
  - **Priority**: High
  - **Status**: Done
  - **Description**: API Admin untuk Approve (mengubah order `PAID`, mengurangi kuota permanen, menerbitkan E-Ticket QR Code) atau Reject transaksi.
  - **Dependency**: TSK-BE-14
  - **Acceptance Criteria**: E-Ticket unik tergenerasi otomatis dengan payload QR terenkripsi saat approved.
  - **Estimated Time**: 6 Hours

- [x] **TSK-BE-16: Admin Dashboard API Endpoint**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: API penyedia ringkasan total pendapatan, total tiket terjual, statistik transaksi pending, dan konser aktif.
  - **Dependency**: TSK-BE-15
  - **Acceptance Criteria**: Dashboard menyajikan metrik statistik teragregasi secara efisien.
  - **Estimated Time**: 4 Hours

- [x] **TSK-BE-17: Analytics & Reporting API Endpoint**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: API grafik tren penjualan harian/mingguan dan ekspor data transaksi ke format CSV.
  - **Dependency**: TSK-BE-16
  - **Acceptance Criteria**: Data laporan dapat diunduh dalam format CSV.
  - **Estimated Time**: 4 Hours

- [x] **TSK-BE-18: In-App Notification API Endpoint**
  - **Priority**: Low
  - **Status**: Done
  - **Description**: API riwayat notifikasi internal pengguna (status verifikasi pembayaran, pengingat konser).
  - **Dependency**: TSK-BE-05
  - **Acceptance Criteria**: Customer menerima notifikasi saat status pembayaran diperbarui admin.
  - **Estimated Time**: 3 Hours

- [x] **TSK-BE-19: Input Validation & Sanitization Engine**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Mengintegrasikan validator schema (Zod / Joi) pada seluruh payload request API.
  - **Dependency**: TSK-BE-02
  - **Acceptance Criteria**: Request dengan data tidak valid ditolak dengan format error standardized.
  - **Estimated Time**: 4 Hours

- [x] **TSK-BE-20: Global Error Handling & Logging Middleware**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Menangani uncaught exception, 404, 500 error, dan pencatatan log internal.
  - **Dependency**: TSK-BE-02
  - **Acceptance Criteria**: Tidak ada API crash yang mengembalikan stack trace mentah ke client.
  - **Estimated Time**: 3 Hours

- [x] **TSK-BE-21: API Endpoint Testing & Postman Collection**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Menjalankan pengujian otomatis/manual untuk seluruh endpoint API dan mendokumentasikan Postman collection.
  - **Dependency**: TSK-BE-01 s/d TSK-BE-20
  - **Acceptance Criteria**: Seluruh endpoint lolos pengujian HTTP status code (200, 201, 400, 401, 403, 404, 500).
  - **Estimated Time**: 6 Hours

---

## Phase 4: Web React Application

> **ATURAN WAJIB**: Phase 4 harus selesai 100% dan dites sebelum melanjut ke Phase 5.

- [x] **TSK-FE-01: Setup React Project & Design System Tokens**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Setup React (Vite / React 18), TailwindCSS / CSS variables, Google Font Inter, dan warna tema (`#7C3AED`, `#06B6D4`, `#0F172A`, `#F8FAFC`).
  - **Dependency**: Phase 3 Selesai
  - **Acceptance Criteria**: Project React berjalan dengan design system tokens yang siap dipakai.
  - **Estimated Time**: 3 Hours

- [x] **TSK-FE-02: Glassmorphic Sticky Navbar Component**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Komponen Navbar melayang dengan backdrop blur `16px`, navigasi link, quick search, toggle dark/light mode, dan menu avatar.
  - **Dependency**: TSK-FE-01
  - **Acceptance Criteria**: Navbar responsif dan sticky di bagian atas layar.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-03: Footer Component**
  - **Priority**: Low
  - **Status**: Done
  - **Description**: Komponen Footer dengan tautan menu, sosial media, metode pembayaran, dan copyright.
  - **Dependency**: TSK-FE-01
  - **Acceptance Criteria**: Footer tampil rapi di seluruh halaman publik.
  - **Estimated Time**: 2 Hours

- [x] **TSK-FE-04: Hero Section & Carousel Banner**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Slider banner konser utama dengan headline glassmorphism dan tombol quick search.
  - **Dependency**: TSK-FE-01
  - **Acceptance Criteria**: Banner berganti otomatis dengan animasi transisi halus.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-05: Popular Concert Section & Ticket Progress Bar**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Section konser terpopuler dengan progress bar penjualan tiket dan badge HOT.
  - **Dependency**: TSK-FE-01
  - **Acceptance Criteria**: Menampilkan grid card konser terpopuler dari API.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-06: Upcoming Concert Section**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Carousel / Grid konser yang akan datang diurutkan berdasarkan tanggal terdekat.
  - **Dependency**: TSK-FE-01
  - **Acceptance Criteria**: Menampilkan konser terdekat.
  - **Estimated Time**: 3 Hours

- [x] **TSK-FE-07: Category Filter Chips**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Baris filter genre musik (Pop, Rock, Jazz, K-Pop, EDM) untuk menyaring tampilan konser.
  - **Dependency**: TSK-FE-01
  - **Acceptance Criteria**: Klik chip memfilter daftar konser secara instan.
  - **Estimated Time**: 2 Hours

- [x] **TSK-FE-08: Landing Page Integration**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Perakitan penuh komponen Landing Page (Hero, Countdown, Popular, Upcoming, Gallery, Footer).
  - **Dependency**: TSK-FE-02 s/d TSK-FE-07
  - **Acceptance Criteria**: Landing page tampil memukau dan terhubung dengan Backend API.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-09: Explore & Search Concert Page**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Halaman pencarian konser komprehensif dengan filter sidebar (Kota, Harga Range Slider, Tanggal, Genre) dan sorting.
  - **Dependency**: TSK-FE-08
  - **Acceptance Criteria**: Pencarian kata kunci dan kombinasi filter berjalan lancar.
  - **Estimated Time**: 6 Hours

- [x] **TSK-FE-10: Concert Detail Page & Interactive Map**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Halaman detail konser, live countdown timer, embed Google Maps, accordion FAQ, dan sticky booking card.
  - **Dependency**: TSK-FE-09
  - **Acceptance Criteria**: Seluruh data konser, venue, map, FAQ, dan kategori tiket tampil presisi.
  - **Estimated Time**: 6 Hours

- [x] **TSK-FE-11: Booking Ticket Component & Quantity Selector**
  - **Priority**: High
  - **Status**: Done
  - **Description**: UI pemilihan kategori kursi (VIP, CAT, Festival) dan kontrol jumlah kuantitas tiket (1-5).
  - **Dependency**: TSK-FE-10
  - **Acceptance Criteria**: Pemilihan tiket tervalidasi sesuai sisa kuota yang tersedia.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-12: Checkout Page & Holding Timer (15-min)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Form pengisian data identitas pemegang tiket, countdown 15 menit penguncian kuota, dan klaim promo voucher.
  - **Dependency**: TSK-FE-11
  - **Acceptance Criteria**: Timer 15 menit berjalan tepat waktu dan form checkout memunculkan ringkasan biaya lengkap.
  - **Estimated Time**: 6 Hours

- [x] **TSK-FE-13: Payment Upload Page**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Halaman instruksi nomor rekening bank transfer dan drag-and-drop unggah foto bukti pembayaran.
  - **Dependency**: TSK-FE-12
  - **Acceptance Criteria**: Gambar bukti bayar berhasil diunggah dan status order diperbarui menjadi `PENDING_VERIFICATION`.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-14: Order History & Download E-Ticket Page**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Halaman riwayat transaksi customer, indikator badge status (Pending, Paid, Rejected), dan tombol unduh E-Ticket PDF / QR Code.
  - **Dependency**: TSK-FE-13
  - **Acceptance Criteria**: Customer dapat melihat E-Ticket ber-QR Code untuk order yang telah `PAID`.
  - **Estimated Time**: 5 Hours

- [x] **TSK-FE-15: User Profile & Security Settings**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Halaman manajemen profil diri, ubah nama/HP, dan ubah password.
  - **Dependency**: TSK-FE-01
  - **Acceptance Criteria**: Update data profil terhubung dengan API Backend.
  - **Estimated Time**: 3 Hours

- [x] **TSK-FE-16: Favorite / Wishlist Page**
  - **Priority**: Low
  - **Status**: Done
  - **Description**: Halaman daftar konser impian yang telah ditandai tombol Love oleh customer.
  - **Dependency**: TSK-FE-09
  - **Acceptance Criteria**: Menampilkan daftar konser favorit pengguna secara terpisah.
  - **Estimated Time**: 3 Hours

- [x] **TSK-FE-17: Notification Center Component**
  - **Priority**: Low
  - **Status**: Done
  - **Description**: Dropdown / Halaman notifikasi transaksi internal pengguna.
  - **Dependency**: TSK-FE-02
  - **Acceptance Criteria**: Menampilkan daftar notifikasi terbaru.
  - **Estimated Time**: 3 Hours

- [x] **TSK-FE-18: Admin Dashboard Portal & Layout**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Layout terisolasi `/admin` dengan collapsible glass sidebar, topbar admin, dan 4 stat summary cards.
  - **Dependency**: TSK-FE-01
  - **Acceptance Criteria**: Layout admin terproteksi khusus role Administrator.
  - **Estimated Time**: 5 Hours

- [x] **TSK-FE-19: Analytics & Reporting Component**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Grafik visualisasi tren penjualan tiket (Recharts / Chart.js) dan tombol ekspor laporan CSV.
  - **Dependency**: TSK-FE-18
  - **Acceptance Criteria**: Grafik dirender dengan mulus sesuai data analitik API.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-20: CRUD Management Artist (Admin)**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Tampilan tabel master data artis, modal tambah/edit profil artis, dan hapus data.
  - **Dependency**: TSK-FE-18
  - **Acceptance Criteria**: Admin dapat menambah, merubah, dan menghapus data artis.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-21: CRUD Management Concert (Admin)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Tampilan tabel konser, modal multi-step tambah/edit konser, upload poster, dan penentuan line-up.
  - **Dependency**: TSK-FE-18, TSK-FE-20
  - **Acceptance Criteria**: Admin dapat membuat dan mengedit konser baru.
  - **Estimated Time**: 6 Hours

- [x] **TSK-FE-22: CRUD Management Venue & City (Admin)**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Tampilan tabel venue & kota beserta input koordinat/link Google Maps.
  - **Dependency**: TSK-FE-18
  - **Acceptance Criteria**: Admin dapat mengelola master venue dan kota.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-23: CRUD Management Ticket Category (Admin)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Modul penyesuaian kategori kursi, penetapan harga (Early Bird/Regular), dan kuota awal per konser.
  - **Dependency**: TSK-FE-21
  - **Acceptance Criteria**: Admin dapat menambah/edit kategori tiket konser.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-24: CRUD Management Promo Voucher (Admin)**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Modul kelola kode promo diskon, tanggal berlaku, dan batas kuota voucher.
  - **Dependency**: TSK-FE-18
  - **Acceptance Criteria**: Voucher promo dapat dibuat dan di-nonaktifkan oleh admin.
  - **Estimated Time**: 3 Hours

- [x] **TSK-FE-25: Order Management & Order Detail View (Admin)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Tabel pencarian dan pemantauan seluruh order transaksi pembeli.
  - **Dependency**: TSK-FE-18
  - **Acceptance Criteria**: Admin dapat memfilter order berdasarkan status.
  - **Estimated Time**: 4 Hours

- [x] **TSK-FE-26: Payment Verification Module (Admin)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Modal pratinjau gambar bukti transfer bank + Tombol Approve (terbitkan tiket) vs Reject (tolak order dengan alasan).
  - **Dependency**: TSK-FE-25
  - **Acceptance Criteria**: Pembayaran yang di-approve langsung mengubah status order menjadi PAID dan menerbitkan E-Ticket.
  - **Estimated Time**: 5 Hours

- [x] **TSK-FE-27: Manage Ticket Quota & Adjust Stock (Admin)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Fitur penyesuaian kuota langsung (*real-time stock adjustment*) jika ada kuota fisik tambahan.
  - **Dependency**: TSK-FE-23
  - **Acceptance Criteria**: Penyesuaian kuota berdampak langsung pada ketersediaan di halaman customer.
  - **Estimated Time**: 3 Hours

- [x] **TSK-FE-28: Close / Open Ticket Sales Toggle (Admin)**
  - **Priority**: Medium
  - **Status**: Done
  - **Description**: Switch toggle instan untuk menutup atau membuka kembali penjualan tiket konser tertentu.
  - **Dependency**: TSK-FE-21
  - **Acceptance Criteria**: Saat ditutup, tombol "Beli Tiket" di halaman customer berubah menjadi "Sales Closed".
  - **Estimated Time**: 2 Hours

- [x] **TSK-FE-29: Responsiveness Audit (Desktop, Tablet, Mobile Web)**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Memastikan antarmuka Web rapi dan konsisten pada resolusi 360px hingga 1920px.
  - **Dependency**: TSK-FE-01 s/d TSK-FE-28
  - **Acceptance Criteria**: Tidak ada elemen *overflow horizontal*, teks terpotong, atau tampilan merenggang.
  - **Estimated Time**: 5 Hours

- [x] **TSK-FE-30: Web React Integration Testing**
  - **Priority**: High
  - **Status**: Done
  - **Description**: Uji coba *user journey* menyeluruh dari pencarian konser, checkout, hingga download tiket.
  - **Dependency**: TSK-FE-29
  - **Acceptance Criteria**: Seluruh aliran web frontend terintegrasi sempurna dengan backend API tanpa error console.
  - **Estimated Time**: 6 Hours

---

## Phase 5: React Native Mobile Application

> **ATURAN WAJIB**: Phase 5 harus selesai 100% dan dites sebelum melanjut ke Phase 6.

- [ ] **TSK-RN-01: Setup React Native Project Architecture**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Inisialisasi React Native (Expo / CLI), konfigurasi React Navigation, NativeWind, dan Axios API Client.
  - **Dependency**: Phase 4 Selesai
  - **Acceptance Criteria**: Aplikasi React Native berjalan di simulator iOS dan Android.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-RN-02: Mobile Authentication Screens (Login & Register)**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Layar Register & Login mobile UI dengan form validasi dan penyimpanan token ke SecureStore / AsyncStore.
  - **Dependency**: TSK-RN-01
  - **Acceptance Criteria**: Customer dapat login dan sesi tersimpan otomatis di perangkat HP.
  - **Estimated Time**: 5 Hours

- [ ] **TSK-RN-03: Mobile Home Screen & Carousel**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Layar utama mobile (Header profil singkat, Banner Carousel, Quick Category Chips, Popular Concerts horizontal scroll).
  - **Dependency**: TSK-RN-02
  - **Acceptance Criteria**: Home screen dirender dengan cepat dan smooth scroll.
  - **Estimated Time**: 5 Hours

- [ ] **TSK-RN-04: Mobile Concert Search & List Screen**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Layar katalog konser dengan search input dan bottom sheet filter (Kota, Genre, Price Range).
  - **Dependency**: TSK-RN-03
  - **Acceptance Criteria**: Pencarian dan penyaringan data berjalan responsif di perangkat mobile.
  - **Estimated Time**: 5 Hours

- [ ] **TSK-RN-05: Mobile Concert Detail Screen**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Informasi detail konser responsif, countdown timer widget, dan sticky bottom CTA button ("Beli Tiket").
  - **Dependency**: TSK-RN-04
  - **Acceptance Criteria**: Detail konser tampil jelas dengan animasi gesture smooth.
  - **Estimated Time**: 5 Hours

- [ ] **TSK-RN-06: Mobile Ticket Booking Wizard**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Modal bottom sheet pemilihan kategori tiket dan penentuan kuantitas tiket.
  - **Dependency**: TSK-RN-05
  - **Acceptance Criteria**: Pemilihan tiket terhubung langsung dengan kuota backend.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-RN-07: Mobile Checkout Screen & Holding Timer**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Pengisian data pemegang tiket, input voucher promo, dan timer 15 menit batas waktu bayar.
  - **Dependency**: TSK-RN-06
  - **Acceptance Criteria**: Transaksi terbuat dan timer holding kuota berfungsi aktif.
  - **Estimated Time**: 5 Hours

- [ ] **TSK-RN-08: Mobile Payment Upload (Camera / Gallery Picker)**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Fitur pengunggahan bukti bayar langsung dari Kamera HP atau Galeri foto menggunakan ImagePicker.
  - **Dependency**: TSK-RN-07
  - **Acceptance Criteria**: Foto resi berhasil diambil dari HP dan terunggah ke backend API.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-RN-09: Mobile Order History Screen**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Layar riwayat order dengan status badge berwarna (Pending, Paid, Rejected).
  - **Dependency**: TSK-RN-08
  - **Acceptance Criteria**: Menampilkan daftar order pengguna dengan pull-to-refresh.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-RN-10: Mobile QR Ticket View (Offline/Online Accessible)**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Tampilan layar E-Ticket khusus ber-QR Code dengan fitur auto-brightness max untuk mempermudah scanning di venue.
  - **Dependency**: TSK-RN-09
  - **Acceptance Criteria**: QR Code dirender dengan jelas dari payload terenkripsi.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-RN-11: Mobile Favorite / Wishlist Screen**
  - **Priority**: Low
  - **Status**: To Do
  - **Description**: Layar tab penyimpanan konser favorit customer.
  - **Dependency**: TSK-RN-04
  - **Acceptance Criteria**: Konser favorit tersinkronisasi dengan akun pengguna.
  - **Estimated Time**: 3 Hours

- [ ] **TSK-RN-12: Mobile Notification Screen**
  - **Priority**: Low
  - **Status**: To Do
  - **Description**: Layar notifikasi pengingat H-7, H-3, H-1 serta pembaruan verifikasi order.
  - **Dependency**: TSK-RN-02
  - **Acceptance Criteria**: Daftar notifikasi tampil dengan urutan terbaru.
  - **Estimated Time**: 3 Hours

- [ ] **TSK-RN-13: Mobile Profile & Settings Screen**
  - **Priority**: Medium
  - **Status**: To Do
  - **Description**: Layar manajemen profil customer, ubah kata sandi, dan tombol logout.
  - **Dependency**: TSK-RN-02
  - **Acceptance Criteria**: Pengaturan profil terbarui dan logout menghapus token keamanan.
  - **Estimated Time**: 3 Hours

- [ ] **TSK-RN-14: Mobile Responsive & Device Compatibility Audit**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Memastikan layout tampil konsisten pada berbagai rasio layar Android & iOS (termasuk Notch & Dynamic Island).
  - **Dependency**: TSK-RN-01 s/d TSK-RN-13
  - **Acceptance Criteria**: Tampilan rapi tanpa terpotong safe area inset.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-RN-15: React Native Mobile Integration Testing**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Pengujian *end-to-end* aplikasi mobile pada perangkat fisik (Real Device Testing).
  - **Dependency**: TSK-RN-14
  - **Acceptance Criteria**: Seluruh alur mobile dari login hingga QR ticket berjalan tanpa crash.
  - **Estimated Time**: 5 Hours

---

## Phase 6: Comprehensive Testing

> **ATURAN WAJIB**: Phase 6 harus selesai 100% sebelum melanjut ke Phase 7.

- [ ] **TSK-TST-01: Backend API Automated & Stress Testing**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Menjalankan pengujian beban (*load testing*) 1.000 concurrent requests/detik menggunakan k6 / Artillery untuk mensimulasikan *ticket war*.
  - **Dependency**: Phase 5 Selesai
  - **Acceptance Criteria**: API tetap merespon < 500ms tanpa data error atau *double booking*.
  - **Estimated Time**: 6 Hours

- [ ] **TSK-TST-02: Web Frontend End-to-End Testing**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Pengujian UI otomatis menguji skenario utama pembeli dan admin.
  - **Dependency**: TSK-TST-01
  - **Acceptance Criteria**: Seluruh skenario pengujian UI dinyatakan Lulus (Pass).
  - **Estimated Time**: 5 Hours

- [ ] **TSK-TST-03: Mobile App Integration & Regression Testing**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Pengujian regresi penuh pada build Android APK dan iOS TestFlight.
  - **Dependency**: TSK-TST-01
  - **Acceptance Criteria**: Aplikasi tidak mengalami memory leak atau unexpected crash.
  - **Estimated Time**: 5 Hours

- [ ] **TSK-TST-04: API Security Audit & Vulnerability Scanning**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Audit keamanan terhadap ancaman OWASP Top 10 (SQL Injection, XSS, CSRF, Broken Access Control).
  - **Dependency**: TSK-TST-01
  - **Acceptance Criteria**: Tidak ditemukan celah keamanan kategori Critical atau High.
  - **Estimated Time**: 6 Hours

- [ ] **TSK-TST-05: Input Validation & Sanitization Verification**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Menguji toleransi input ekstrim, payload berukuran besar, dan file upload malicious.
  - **Dependency**: TSK-TST-04
  - **Acceptance Criteria**: Seluruh input jahat berhasil ditolak oleh middleware backend.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-TST-06: End-to-End Performance Tuning & Optimization**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Optimalisasi query database slow-log, kompresi aset media gambar, dan caching API.
  - **Dependency**: TSK-TST-01
  - **Acceptance Criteria**: Lighthouse score web > 90 dan waktu muat halaman < 2.5 detik.
  - **Estimated Time**: 5 Hours

---

## Phase 7: ERD & Database Documentation

> 🛑 **PERINGATAN KRITIKAL**: ERD dan dokumentasi skema database final BARU BOLEH dibuat pada fase ini setelah SELURUH kodingan, backend, web, mobile, dan pengujian selesai 100%.

- [ ] **TSK-DOC-01: Reverse Engineering & Final ERD Generation**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Menggenerasi diagram ERD (Entity Relationship Diagram) resmi dan presisi 100% dari struktur tabel MySQL2 yang telah selesai dan dites.
  - **Dependency**: Phase 6 Selesai (Seluruh testing lulus)
  - **Acceptance Criteria**: File diagram ERD visual resmi terbuat tanpa perbedaan atribut dengan database riil.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-DOC-02: Database Table & Column Mapping Documentation**
  - **Priority**: Medium
  - **Status**: To Do
  - **Description**: Menyusun kamus data (*data dictionary*) yang menjelaskan setiap kolom, tipe data, nullable, default value, dan foreign key.
  - **Dependency**: TSK-DOC-01
  - **Acceptance Criteria**: Berkas dokumentasi tabel lengkap dan siap diulas oleh tim DBA.
  - **Estimated Time**: 4 Hours

- [ ] **TSK-DOC-03: Relasi & Cardinality Flow Mapping**
  - **Priority**: Medium
  - **Status**: To Do
  - **Description**: Dokumentasi rinci hubungan kardinalitas (1:1, 1:N, N:M) antar entitas utama platform ConcertHub.
  - **Dependency**: TSK-DOC-01
  - **Acceptance Criteria**: Penjelasan relasi bisnis terdokumentasikan dengan rinci.
  - **Estimated Time**: 3 Hours

- [ ] **TSK-DOC-04: Final Project Handover Documentation**
  - **Priority**: High
  - **Status**: To Do
  - **Description**: Menyusun panduan deployment, instruksi penjalanan server, dan dokumentasi arsitektur final ConcertHub.
  - **Dependency**: TSK-DOC-02, TSK-DOC-03
  - **Acceptance Criteria**: Dokumentasi final lengkap dan siap diserahterimahkan (*handover*).
  - **Estimated Time**: 4 Hours

---
*Roadmap Tasks.md ini disusun berdasarkan metodologi standar Jira Sprint untuk memastikan kualitas produk ConcertHub yang aman, terstruktur, dan berstandar industri.*
