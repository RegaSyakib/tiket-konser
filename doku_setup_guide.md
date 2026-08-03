# 📘 Panduan Integrasi DOKU Sandbox Dashboard & Webhook Setup

Dokumen ini berisi panduan langkah demi langkah cara melakukan konfigurasi pada **Dashboard DOKU Sandbox versi Terbaru** untuk mengaktifkan metode pembayaran (E-Wallet, Virtual Account, QRIS, Kartu Kredit) serta cara setting **Payment Notification URL (Webhook)** saat aplikasi masih berjalan di lokal (`localhost`) sebelum dideploy.

---

## 1. Akses Dashboard DOKU Sandbox Terbaru

1. Buka browser dan masuk ke Dashboard DOKU Sandbox:
   👉 **[https://sandbox.doku.com/](https://sandbox.doku.com/)** atau **[https://bo.doku.com/](https://bo.doku.com/)**
2. Login menggunakan akun DOKU Sandbox Anda.
3. Pastikan indikator environment di kanan atas / kiri atas terpilih **SANDBOX**.

---

## 2. Pengaturan Kredensial API (.env)

Pastikan Client ID dan Secret Key yang Anda miliki sudah sesuai di file `backend/.env`:

```env
DOKU_CLIENT_ID=BRN-0256-1785750845916
DOKU_SECRET_KEY=SK-j7qj1dU08fWjt0uEIYcO
DOKU_API_URL=https://api-sandbox.doku.com
```

---

## 3. Cara Mengaktifkan Kanal Pembayaran (Virtual Account, QRIS, E-Wallet, CC)

Di Dashboard DOKU Sandbox versi Terbaru:

1. Masuk ke menu **"Configuration"** / **"Pengaturan"** > **"Payment Channel"** (atau **"Metode Pembayaran"**).
2. Aktifkan (Centang / Toggle ON) kanal pembayaran yang ingin digunakan:
   - **Virtual Account**: BCA, Mandiri, BRI, BNI, Permata, Danamon, CIMB Niaga.
   - **QRIS / E-Wallet**: QRIS Instant, GoPay, OVO, ShopeePay, DANA, LinkAja.
   - **Credit Card / Debit**: Visa, MasterCard, JCB.
3. Klik **Save / Simpan Pengaturan**.

---

## 4. Cara Setting Payment Notification URL (Webhook) Sebelum Dideploy (Lokal / Localhost)

### ❓ Mengapa Diperlukan URL Webhook Publik?
Server DOKU berada di cloud (`api-sandbox.doku.com`) sehingga **TIDAK BISA** langsung mengirim notifikasi HTTP POST ke `http://localhost:3000`. 
Agar DOKU Sandbox dapat mengirim notifikasi callback ke laptop Anda secara otomatis, gunakan tool tunneling gratis seperti **ngrok** atau **localtunnel**.

---

### 🚀 Cara 1: Menggunakan `ngrok` (Sangat Direkomendasikan)

1. Buka Terminal / PowerShell baru di laptop Anda.
2. Jalankan perintah berikut untuk mengekspos port backend Next.js (port `3000`):
   ```bash
   npx ngrok http 3000
   ```
3. `ngrok` akan memberikan URL publik HTTPS gratis, misalnya:
   `https://a1b2-114-122-10-5.ngrok-free.app`

4. URL Notification DOKU Anda adalah:
   ```text
   https://a1b2-114-122-10-5.ngrok-free.app/api/payments/doku/notify
   ```

---

### 🚀 Cara 2: Menggunakan `localtunnel` (Tanpa Perlu Login/Daftar)

1. Buka Terminal / PowerShell baru:
   ```bash
   npx localtunnel --port 3000
   ```
2. Anda akan mendapatkan URL publik HTTPS, misalnya:
   `https://cool-panda-99.loca.lt`

3. URL Notification DOKU Anda adalah:
   ```text
   https://cool-panda-99.loca.lt/api/payments/doku/notify
   ```

---

## 5. Input Notification URL di Dashboard DOKU Sandbox Terbaru

1. Di Dashboard DOKU Sandbox (`sandbox.doku.com`):
2. Masuk ke menu **"Developer"** / **"Pengaturan Aplikasi"** > **"Notification URL"** atau **"Webhook"**.
3. Di bagian **DOKU Checkout / HTTP Notification URL**, tempelkan URL publik dari ngrok/localtunnel tadi:
   ```text
   https://YOUR-PUBLIC-URL.ngrok-free.app/api/payments/doku/notify
   ```
4. Pilih Event: `PAYMENT_STATUS` / `SUCCESS` / `FAILED`.
5. Klik **Simpan / Save Changes**.

---

## 6. Pengujian Pembayaran & Auto-Approve

1. Lakukan checkout tiket di aplikasi **ConcertHub**.
2. Klik tombol **"1. Buka Halaman Pembayaran DOKU Gateway"** untuk bayar via simulator DOKU Sandbox.
3. Di simulator DOKU Sandbox, pilih metode pembayaran (misal QRIS / BCA Virtual Account) dan klik **Pay / Complete**.
4. Jika ngrok aktif, DOKU akan otomatis mengirim notifikasi ke backend Anda dan status order langsung menjadi **`PAID`** (Lunas) tanpa persetujuan admin!
5. Sebagai alternatif cepat di lokal tanpa ngrok, cukup klik tombol **"2. Cek & Verifikasi Pembayaran DOKU Otomatis (Auto-Approve Instan)"** di halaman pembayaran app.
