# Product Requirement Document (PRD)
## ConcertHub — Platform Pemesanan Tiket Konser Berbasis Web & Mobile

---

## 1. Project Overview

### 1.1 Nama Project
**ConcertHub**

### 1.2 Tujuan Project
Tujuan utama pengembangan platform **ConcertHub** adalah:
1. **Digitalisasi & Efisiensi Pemesanan Tiket**: Menyediakan platform *end-to-end* yang seamless, modern, dan andal untuk transaksi pemesanan tiket konser musik secara daring baik melalui Web maupun Mobile app.
2. **Pengalaman Pengguna (UX) Terbaik**: Menghadirkan antarmuka visual yang memukau, responsif, intuitif, dan cepat sehingga pengguna dapat menemukan konser impian dan menyelesaikan pemesanan tiket dalam kurun waktu kurang dari 3 menit.
3. **Manajemen Penjualan & Event Terpusat**: Memberikan sarana inventaris dan analitik real-time bagi penyelenggara/admin untuk mengelola kuota tiket, harga dinamis, verifikasi pembayaran, serta analitik pendapatan.

### 1.3 Background
Industri pertunjukan musik dan konser mengalami lonjakan permintaan yang sangat pesat. Namun, penikmat konser sering kali menghadapi berbagai tantangan, seperti:
- Akses informasi konser yang terfragmentasi.
- Pembelian tiket melalui saluran informal yang rentan penipuan (*scamming* & percaloan).
- Proses pemesanan tiket yang rumit, lambat, dan sering mengalami crash saat *war ticket*.
- Kurangnya transparansi ketersediaan kuota dan kategori kursi.

ConcertHub hadir sebagai solusi terintegrasi yang menjembatani penyelenggara konser (Organizer/Admin) dengan penggemar musik (Customer) secara aman, cepat, dan transparan.

### 1.4 Target User
1. **Music Enthusiasts / Gen-Z & Millennial (18 - 35 Tahun)**: Pengguna aktif smartphone & web yang mencari pengalaman praktis dalam mencari konser, melakukan pembelian tiket cepat, hingga akses E-Ticket dalam bentuk QR Code.
2. **Event Organizer & Admin Operational**: Tim operasional yang membutuhkan kontrol penuh terhadap tata kelola konser, manajemen kuota tiket per kategori, verifikasi transaksi pembayaran, serta laporan keuangan & analitik penjualan.

### 1.5 Scope Project
- **Web Platform**: 
  - Portal Publik (Guest & Customer): Landing page, pencarian, detail konser, pemesanan tiket, checkout, unggah bukti bayar, manajemen profil, favorit, dan tiket.
  - Portal Administrator (Admin): Dashboard analitik, CRUD master data (Konser, Artis, Kategori Tiket, Venue, Kota, Promo), verifikasi pembayaran, dan pengawasan kuota.
- **Mobile Application**:
  - Aplikasi khusus Customer (iOS & Android Native/Cross-platform UI): Pengalaman mobile-first dengan tiket QR offline/online, rekomendasi personal, favorit, notifikasi, dan kemudahan upload pembayaran.

---

## 2. Business Problem

1. **Risiko Penipuan Tiket (Ticket Scams)**: Tingginya angka penipuan tiket konser akibat ketiadaan validator tiket resmi berlisensi QR yang unik.
2. **Antrean Transaksi & Crash Sistem**: Kegagalan server dan bottleneck sistem saat *high-traffic event / war ticket* yang merugikan baik pembeli maupun penyelenggara.
3. **Proses Verifikasi Pembayaran Manual yang Lambat**: Pembayaran yang tertunda atau salah verifikasi dapat mengurangi konversi penjualan tiket.
4. **Kurangnya Analitik Real-time bagi Organizer**: Penyelenggara kesulitan memantau laju penjualan tiket per kategori kursi dan efektivitas voucher promo secara real-time.

---

## 3. Solution

ConcertHub menghadirkan ekosistem digital terpadu berbasis Web dan Mobile dengan solusi teknis:
1. **Sistem Pemesanan Tiket Terstruktur & Real-Time**: Kuota tiket terkunci otomatis saat reservasi sementara (holding time 15 menit) untuk mencegah *double booking*.
2. **E-Ticket dengan Dynamic QR Code**: Tiket digital yang tersimpan aman di akun pembeli, dilengkapi QR code unik yang siap diverifikasi saat hari-H konser.
3. **Manajemen Admin Komprehensif**: Dashboard analitik real-time yang mempermudah Admin mengelola kuota, harga dinamis, verifikasi bukti bayar dengan cepat, serta penerbitan voucher promo.
4. **Antarmuka Modern & Rich Aesthetics**: Desain visual futuristik dan responsif dengan fitur indikator tiket hampir habis (*low stock bar*), peta venue interaktif (Google Maps), galeri konser, dan ulasan/FAQ.

---

## 4. User Roles

### 4.1 Web
1. **Guest (Pengunjung Tanpa Login)**
   - Dapat mengeksplorasi konser, mencari konser, melihat detail event, melihat artis, galeri, FAQ, dan peta lokasi.
   - Tidak dapat melakukan pemesanan tiket atau menyimpan konser favorit sebelum mendaftar/login.
2. **Customer (Pengguna Terdaftar)**
   - Memiliki seluruh hak akses Guest.
   - Dapat melakukan pemesanan tiket (Booking & Checkout), klaim promo, mengunggah bukti pembayaran, mengunduh E-Ticket, mengelola Wishlist/Favorite, serta menerima notifikasi transaksi.
3. **Admin (Administrator Platform)**
   - Mengakses portal terisolasi `/admin`.
   - Mengelola master data (Konser, Artis, Kategori Tiket, Venue, Kota, Promo Voucher).
   - Melakukan verifikasi/penolakan bukti pembayaran, menutup/membuka penjualan tiket, mengelola kuota, serta memantau analitik penjualan dan pendapatan.

### 4.2 Mobile
1. **Customer (Mobile User)**
   - Fitur lengkap khusus pembeli tiket (Register, Login, Home, Explore, Detail, Booking, Upload Bukti Pembayaran, Order History, Tampilan E-Ticket / QR Ticket, Favorite/Wishlist, Notification, dan Edit Profile).

---

## 5. Core Features

### 5.1 Web Customer
- **Register**: Pendaftaran akun menggunakan Nama, Email, Nomor Telepon, dan Password.
- **Login**: Autentikasi aman berbasis sesi/token JWT.
- **Landing Page**: Banner konser pilihan, konser populer, rekomendasi konser, kategori genre musik, dan pencarian cepat.
- **Explore Concert**: Katalog daftar seluruh konser dengan fitur sorting (Termurah, Terpopuler, Terdekat, Terbaru).
- **Search Concert**: Pencarian kata kunci instan berdasarkan nama konser, nama artis, atau venue.
- **Filter Concert**: Filter lanjutan berdasarkan Kota, Genre Musik, Rentang Harga, dan Tanggal Event.
- **Detail Concert**: Halaman komprehensif berisi deskripsi event, line-up artis, countdown timer, peta lokasi, kategori tiket & harga, FAQ, serta T&C.
- **Booking Ticket**: Pemilihan kategori kursi/tiket dan jumlah kuantitas tiket (multiple ticket purchase).
- **Checkout**: Ringkasan pemesanan, pengisian data pemegang tiket, input kode voucher promo, dan petunjuk pembayaran.
- **Upload Payment Proof**: Form pengunggahan bukti transfer bank / resi pembayaran.
- **Order History**: Riwayat seluruh transaksi (Status: Pending Verification, Paid, Cancelled/Expired).
- **Download E-Ticket**: Pengunduhan tiket PDF / tampilan E-Ticket resmi setelah pembayaran diverifikasi.
- **Profile**: Manajemen data pribadi, ubah password, dan histori transaksi.
- **Favorite Concert**: Daftar konser yang disukai/disimpan oleh customer.
- **Notification**: Pusat pemberitahuan terkait status verifikasi pesanan dan pengingat konser.

### 5.2 Web Admin
- **Login Admin**: Portal masuk khusus staf administrator.
- **Dashboard**: Overview ringkasan total pendapatan, total tiket terjual, transaksi pending verifikasi, dan konser aktif.
- **CRUD Concert**: Tambah, edit, hapus, dan tampilkan data konser (Judul, Deskripsi, Tanggal, Jam, Banner, Status Active/Draft/Finished).
- **CRUD Artist**: Kelola profil artis/line-up (Nama, Bio, Foto, Social Media).
- **CRUD Ticket Category**: Kelola kategori tiket per konser (VIP, CAT 1, CAT 2, Festival, Harga, Kuota Awal, Kuota Tersisa).
- **CRUD Venue**: Kelola tempat penyelenggaraan (Nama Venue, Alamat Lengkap, Kapasitas, Embed Google Maps).
- **CRUD City**: Kelola master data kota penyelenggaraan konser.
- **CRUD Promo**: Kelola kode voucher diskon (Diskon Persen/Nominal, Min Transaction, Max Discount, Kuota Voucher, Masa Berlaku).
- **View Orders**: Daftar tabel seluruh transaksi pelanggan beserta detail item.
- **Verify Payment**: Modul konfirmasi/validasi bukti bayar (Approve -> Tiket terbit & kuota berkurang permanen; Reject -> Tiket batal & kuota kembali).
- **Manage Ticket Quota**: Penyesuaian kuota tiket secara langsung jika ada perubahan kapasitas.
- **Close Ticket Sales**: Toggle instan untuk menutup atau membuka kembali penjualan tiket suatu konser.
- **Sales Analytics**: Grafik laju penjualan tiket harian/mingguan per konser.
- **Revenue Analytics**: Laporan proyeksi dan realisasi pendapatan kotor & bersih platform.

### 5.3 Mobile Customer
- **Register**: Pendaftaran akun via mobile UI.
- **Login**: Masuk akun cepat dengan opsi Remember Me.
- **Home**: Dashboard mobile interaktif (Hero banner carousel, Upcoming Concerts, Popular Artists, Quick Category Chips).
- **Concert List**: Tampilan grid / list konser yang intuitif.
- **Search**: Pencarian instan dengan auto-suggestion.
- **Detail Concert**: Informasi konser responsif dengan sticky CTA button ("Buy Ticket").
- **Booking Ticket**: Flow pemesanan cepat dengan langkah yang mudah diikuti (*step-by-step wizard*).
- **Payment Upload**: Pengunggahan foto bukti transfer langsung dari kamera HP atau galeri.
- **Order History**: Tab pemantauan status pesanan dengan badge warna (Kuning: Pending, Hijau: Paid, Merah: Rejected).
- **QR Ticket**: Layar khusus menampilkan E-Ticket ber-QR Code dengan opsi perbesaran kecerahan layar untuk memudahkan pemindaian.
- **Favorite**: Tab penyimpanan konser impian.
- **Notification**: Daftar notifikasi push internal mengenai status pesanan.
- **Profile**: Pengaturan akun dan opsi Keluar.

---

## 6. Additional Features

1. **Countdown Menuju Konser**: Widget hitung mundur real-time (Hari, Jam, Menit, Detik) di detail konser untuk meningkatkan urgency calon pembeli.
2. **Google Maps Lokasi Konser**: Peta interaktif terintegrasi Google Maps API beserta tombol "Buka Google Maps" untuk petunjuk arah ke venue.
3. **Status Tiket Hampir Habis**: Progress bar visual dan badge peringatan (*"Low Stock - Remaining 12 Tickets!"*) apabila kuota kategori tersisa < 15%.
4. **Wishlist**: Fitur penandaan konser yang ingin dibeli nanti dengan integrasi tombol Love/Bookmark.
5. **Promo Voucher**: Sistem kupon diskon otomatis dengan verifikasi instan di halaman checkout.
6. **Banner Event**: Carousel banner resolusi tinggi untuk mempromosikan konser *Featured* / *Headliner*.
7. **Recommended Concert**: Algoritma rekomendasi konser sejenis berdasarkan genre atau kota pilihan pengguna.
8. **Popular Concert**: Section khusus menampilkan konser dengan jumlah penjualan tiket tertinggi dalam minggu ini.
9. **Ticket Sold Progress**: Indikator persentase tiket yang telah terjual (misal: "85% Sold Out").
10. **Share Event**: Web Share API & Social Share button (WhatsApp, Twitter, Instagram, Copy Link) untuk membagikan event.
11. **Reminder H-7, H-3, H-1**: Notifikasi pengingat otomatis di portal web/mobile sebelum hari konser diselenggarakan.
12. **Multiple Ticket Purchase**: Kemampuan membeli hingga 5 tiket sekaligus dalam 1 kali pemesanan dengan pengisian data pemegang tiket.
13. **Seat Category**: Pemilihan posisi kategori tempat duduk (Seated VIP, Festival Standing, CAT 1, CAT 2, dll).
14. **Dynamic Pricing**: Kemampuan admin menetapkan harga awal (*Early Bird*) dan harga normal (*Presale/Regular*) secara sistemik.
15. **Event Gallery**: Dokumentasi foto & video suasana konser sebelumnya dari artis/organizer terkait.
16. **FAQ Event**: Pertanyaan umum (kebijakan usia, penukaran wristband, barang terlarang) dalam format accordion collapsible.
17. **Terms & Conditions**: Syarat & ketentuan pembelian tiket resmi.
18. **Contact Organizer**: Formulir/tombol kontak langsung ke layanan bantuan event organizer (WhatsApp / Email Support).

---

## 7. Functional Requirements

### 7.1 Autentikasi & Akun
- **FR-AUTH-01**: Sistem harus memungkinkan calon pengguna membuat akun baru dengan mengisi Nama Lengkap, Email unik, Nomor HP, dan Password.
- **FR-AUTH-02**: Sistem harus memvalidasi format email dan mengamankan password menggunakan enkripsi (hashing).
- **FR-AUTH-03**: Pengguna harus dapat melakukan login dengan kombinasi Email dan Password yang terdaftar.
- **FR-AUTH-04**: Sistem harus menyediakan mekanisme pemulihan kata sandi (Forgot Password).

### 7.2 Manajemen Event & Konser (Admin)
- **FR-ADM-01**: Admin dapat membuat event konser baru dengan menginput Judul, Sub-judul, Deskripsi Lengkap, Genre Musik, Artis Terkait, Venue, Tanggal & Jam Dimulai, serta Banner Gambar utama.
- **FR-ADM-02**: Admin dapat mengatur multiple kategori tiket per konser (Nama Kategori, Harga, Jumlah Kuota, Deskripsi Tempat Duduk/Standing).
- **FR-ADM-03**: Admin dapat mengubah status konser menjadi Draft, Published, Sold Out, Cancelled, atau Finished.
- **FR-ADM-04**: Admin dapat mengaktifkan atau mematikan fitur penjualan tiket suatu konser secara instant (*Sale Close Toggle*).

### 7.3 Pemesanan Tiket & Checkout (Customer Web & Mobile)
- **FR-ORD-01**: Sistem harus menampilkan ketersediaan kuota tiket per kategori secara real-time.
- **FR-ORD-02**: Pembeli dapat memilih 1 hingga maksimal 5 tiket per transaksi.
- **FR-ORD-03**: Saat melaju ke halaman checkout, sistem harus mengunci (*hold*) kuota tiket yang dipilih selama 15 menit. Jika timer habis dan pembayaran belum diproses, kuota otomatis dilepas kembali ke publik.
- **FR-ORD-04**: Pembeli harus menginputkan informasi pemegang tiket (Nama Lengkap, Nomor Identitas KTP/SIM/Paspor, Email, No HP).
- **FR-ORD-05**: Pembeli dapat memasukkan Kode Voucher Promo valid. Sistem akan menghitung akumulasi diskon secara otomatis.
- **FR-ORD-06**: Sistem menghitung Total Pembayaran = (Harga Tiket x Kuantitas) - Diskon Promo + Kode Unik/Biaya Layanan.

### 7.4 Verifikasi Pembayaran & Tiket Digital
- **FR-PAY-01**: Pembeli harus dapat mengunggah berkas gambar (JPG, PNG, PDF maks 5MB) sebagai bukti pembayaran bank transfer.
- **FR-PAY-02**: Admin harus dapat melihat antrean pembayaran masuk di halaman "Verify Payment" beserta gambar bukti transfer.
- **FR-PAY-03**: Admin dapat menekan tombol **Approve** (Sistem mengubah status order menjadi PAID, memotong kuota tiket secara permanen, dan menerbitkan E-Ticket) atau **Reject** (Sistem melepaskan kuota tiket dan mengubah status order menjadi REJECTED dengan alasan penolakan).
- **FR-PAY-04**: Setelah transaksi berstatus PAID, customer dapat melihat dan mengunduh E-Ticket yang dilengkapi dengan QR Code unik bertuliskan *Order ID* terkripsi.

### 7.5 Analitik & Dashboard (Admin)
- **FR-ANL-01**: Dashboard Admin harus menyajikan grafik total pendapatan (bulanan & harian).
- **FR-ANL-02**: Admin dapat melihat persentase tiket terjual per konser dan per kategori kursi.
- **FR-ANL-03**: Admin dapat mengeksport daftar transaksi pelanggan ke format CSV/Excel.

---

## 8. Non-Functional Requirements

### 8.1 Performance
- **NFR-PERF-01**: Halaman utama (Landing Page & Explore) harus dapat dimuat dalam waktu kurang dari 2.5 detik pada koneksi internet standar (4G / 10 Mbps).
- **NFR-PERF-02**: Sistem harus mampu menangani hingga 1.000 permintaan concurrent (konkuren) per detik selama periode puncak *ticket war* tanpa kegagalan sistem.
- **NFR-PERF-03**: Penguncian kuota (seat holding) saat booking harus merespon dalam waktu < 500 milidetik untuk mencegah *race condition*.

### 8.2 Security
- **NFR-SEC-01**: Seluruh lalu lintas data antara Klien dan Server wajib menggunakan enkripsi HTTPS (SSL/TLS 1.3).
- **NFR-SEC-02**: Kata sandi pengguna wajib di-hash menggunakan algoritma enkripsi teruji (seperti bcrypt / Argon2).
- **NFR-SEC-03**: Data QR Code E-Ticket harus disinkronkan dengan checksum/hash kriptografi untuk mencegah pemalsuan tiket.
- **NFR-SEC-04**: Portal Administrator harus dilindungi dengan Role-Based Access Control (RBAC) ketat.

### 8.3 Responsive & Compatibility
- **NFR-RES-01**: Web platform harus sepenuhnya responsif di berbagai resolusi layar (Mobile: 360px–480px, Tablet: 768px–1024px, Desktop: 1200px+).
- **NFR-RES-02**: Mobile app harus kompatibel dengan OS Android versi 8.0+ dan iOS versi 13.0+.
- **NFR-RES-03**: Tampilan antarmuka mendukung mode kontras tinggi dan estetika *Dark Theme / Glassmorphism* yang nyaman di mata.

### 8.4 Scalability
- **NFR-SCA-01**: Arsitektur backend dan basis data harus mendukung perluasan horisontal (*horizontal scaling*) saat terjadi lonjakan trafik lalu lintas tiket.
- **NFR-SCA-02**: Penyimpanan berkas media (banner konser, bukti pembayaran) memanfaatkan Cloud Storage CDN agar beban server tetap ringan.

### 8.5 Maintainability
- **NFR-MNT-01**: Kode program harus ditulis menggunakan prinsip pemisahan tugas (*Clean Architecture / Modular Components*) untuk memudahkan penambahan fitur di masa mendatang.
- **NFR-MNT-02**: Setiap modul utama harus dilengkapi dengan dokumentasi teknis dan struktur folder yang jelas.

### 8.6 Accessibility
- **NFR-ACC-01**: Antarmuka web memenuhi standar W3C WCAG 2.1 level AA untuk aksesibilitas kontras teks dan navigasi keyboard.
- **NFR-ACC-02**: Form input memiliki placeholder dan label pesan kesalahan (error message) yang jelas bagi pengguna.

---

## 9. User Flow

### 9.1 Flow Guest (Web)
```
[Buka Website] 
       │
       ▼
[Landing Page ConcertHub]
       │
       ├───────────────────────────────┐
       ▼                               ▼
[Explore / Search Concert]    [Lihat Detail Konser]
       │                               │
       ▼                               ▼
[Filter Kota/Genre/Harga]      [Cek Countdown, Artist, Line-up, FAQ]
       │                               │
       └───────────────┬───────────────┘
                       │
                       ▼
            [Klik Tombol "Beli Tiket"]
                       │
                       ▼
          [Pop-up / Modal: "Silakan Login"]
                       │
                       ▼
           [Redirect ke Halaman Login/Register]
```

### 9.2 Flow Customer (Web & Mobile)
```
[Login Akun Customer]
       │
       ▼
[Pilih Konser & Klik "Beli Tiket"]
       │
       ▼
[Pilih Kategori Kursi & Jumlah Tiket (Maks 5)]
       │
       ▼
[Masuk Halaman Checkout (Hold Kuota 15 Menit)]
       │
       ├─► Input Data Pemegang Tiket (KTP/Nama/Email)
       ├─► Apply Kode Voucher Promo (Opsional)
       │
       ▼
[Klik "Konfirmasi & Bayar"]
       │
       ▼
[Tampil Instruksi Rekening Transfer Bank]
       │
       ▼
[Customer Transfer Mandiri]
       │
       ▼
[Upload Foto Bukti Pembayaran]
       │
       ▼
[Status Transaksi: "PENDING VERIFICATION"]
       │
       ├─── (Admin Memeriksa Bukti Bayar) ───┐
       ▼                                     ▼
 [Jika Approved]                      [Jika Rejected]
       │                                     │
       ▼                                     ▼
 Status: "PAID"                        Status: "REJECTED"
 Tiket Terbit di Order History         Kuota Tiket Dilepas Kembali
 Customer Download E-Ticket / QR
```

### 9.3 Flow Admin (Web Portal Admin)
```
[Akses /admin & Login Credentials]
       │
       ▼
[Dashboard Analitik & Ringkasan Penjualan]
       │
       ├─────────────────┬─────────────────┬─────────────────┐
       ▼                 ▼                 ▼                 ▼
[Master CRUD]     [Verify Payment]  [Manage Quota]    [Sales Analytics]
  - Konser          - Cek Resi        - Buka/Tutup      - Ekspor Excel
  - Artis           - Download Gambar   Penjualan       - Laporan omzet
  - Kategori          Bukti Transfer  - Adjust Stock
  - Venue & Kota    - Klik Approve/
  - Voucher Promo     Reject
```

---

## 10. Future Features

1. **Scan QR saat Masuk Venue**: Modul aplikasi mobile validator khusus petugas pintu masuk (*gatekeeper*) untuk pemindaian instan QR code E-Ticket di lokasi venue.
2. **E-Wallet Integration**: Fitur pembayaran instan tanpa upload bukti bayar via GoPay, OVO, ShopeePay, DANA, dan LinkAja.
3. **Midtrans Gateway**: Integrasi Payment Gateway Midtrans (Virtual Account Bank, Credit Card, QRIS) dengan verifikasi otomatis detik itu juga (*auto-settlement*).
4. **Xendit Gateway**: Alternative Payment Gateway profesional untuk mendukung transaksi kartu kredit internasional dan installment.
5. **Email Ticket (Automated PDF)**: Pengiriman tiket elektronik berkas PDF ber-password langsung ke email pengguna secara otomatis setelah pembayaran sukses.
6. **Push Notification System**: Firebase Cloud Messaging (FCM) untuk pengiriman notifikasi pengingat H-7, H-3, H-1 serta promo eksklusif langsung ke smartphone customer.
7. **AI Recommendation Engine**: Rekomendasi konser pintar berbasis machine learning berdasarkan histori transaksi, preferensi artis, dan genre musik favorit customer.

---
*PRD ConcertHub ini disusun sebagai standar cetak biru acuan pengembangan platform pemesanan tiket konser tingkat profesional.*
