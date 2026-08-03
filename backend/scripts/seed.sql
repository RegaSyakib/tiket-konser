-- ============================================================================
-- ConcertHub Database Seeding Script (Sample Data)
-- ============================================================================

USE `concerthub_db`;

-- ----------------------------------------------------------------------------
-- 1. SEED USERS (Password for all accounts is: "password123" -> hashed via bcrypt)
-- ----------------------------------------------------------------------------
INSERT INTO `users` (`id`, `name`, `email`, `password`, `phone`, `role`) VALUES
(1, 'Administrator ConcertHub', 'admin@concerthub.com', '$2b$10$nThyShdFKUKY9QcadCIHTe3AHYa3daftTdyfE2rqZsMBdkEL2IYh.', '081234567890', 'ADMIN'),
(2, 'Budi Santoso', 'budi@gmail.com', '$2b$10$nThyShdFKUKY9QcadCIHTe3AHYa3daftTdyfE2rqZsMBdkEL2IYh.', '081298765432', 'CUSTOMER'),
(3, 'Siti Rahma', 'siti@gmail.com', '$2b$10$nThyShdFKUKY9QcadCIHTe3AHYa3daftTdyfE2rqZsMBdkEL2IYh.', '081311223344', 'CUSTOMER'),
(4, 'Joko Widodo', 'joko@gmail.com', '$2b$10$nThyShdFKUKY9QcadCIHTe3AHYa3daftTdyfE2rqZsMBdkEL2IYh.', '081555667788', 'CUSTOMER');

-- ----------------------------------------------------------------------------
-- 2. SEED CITIES
-- ----------------------------------------------------------------------------
INSERT INTO `cities` (`id`, `name`, `province`) VALUES
(1, 'Jakarta Pusat', 'DKI Jakarta'),
(2, 'Bandung', 'Jawa Barat'),
(3, 'Surabaya', 'Jawa Timur'),
(4, 'Badung', 'Bali');

-- ----------------------------------------------------------------------------
-- 3. SEED VENUES
-- ----------------------------------------------------------------------------
INSERT INTO `venues` (`id`, `city_id`, `name`, `address`, `capacity`, `google_maps_embed`) VALUES
(1, 1, 'Stadion Utama Gelora Bung Karno', 'Jl. Pintu Satu Senayan, Gelora, Kecamatan Tanah Abang, Jakarta Pusat', 78000, 'https://maps.google.com/?q=-6.218333,106.802222'),
(2, 2, 'Sabuga Center (Sasana Budaya Ganesha)', 'Jl. Tamansari No.73, Lb. Siliwangi, Kecamatan Coblong, Kota Bandung', 4000, 'https://maps.google.com/?q=-6.888544,107.610123'),
(3, 3, 'Jatim International Expo', 'Jl. Ahmad Yani No.99, Margorejo, Kec. Wonocolo, Surabaya', 10000, 'https://maps.google.com/?q=-7.317822,112.734892');

-- ----------------------------------------------------------------------------
-- 4. SEED ARTISTS
-- ----------------------------------------------------------------------------
INSERT INTO `artists` (`id`, `name`, `bio`, `photo_url`, `social_media_links`) VALUES
(1, 'Coldplay', 'British rock band formed in London in 1997 consisting of Chris Martin, Jonny Buckland, Guy Berryman, and Will Champion.', '/uploads/artists/coldplay.jpg', '{"instagram": "@coldplay", "spotify": "coldplay"}'),
(2, 'Sheila On 7', 'Grup musik pop rock Indonesia asal Yogyakarta yang didirikan oleh sekelompok pelajar SMA pada 6 Mei 1996.', '/uploads/artists/sheilaon7.jpg', '{"instagram": "@sheilaon7", "spotify": "sheilaon7"}'),
(3, 'TWICE', 'South Korean girl group formed by JYP Entertainment consisting of 9 members.', '/uploads/artists/twice.jpg', '{"instagram": "@twicetagram", "spotify": "twice"}'),
(4, 'Hindia', 'Proyek solo dari Baskara Putra, penyanyi dan penulis lagu asal Jakarta.', '/uploads/artists/hindia.jpg', '{"instagram": "@wordsofhindia", "spotify": "hindia"}');

-- ----------------------------------------------------------------------------
-- 5. SEED CONCERTS
-- ----------------------------------------------------------------------------
INSERT INTO `concerts` (`id`, `venue_id`, `title`, `description`, `genre`, `banner_url`, `event_date`, `event_time`, `status`, `is_sales_open`) VALUES
(1, 1, 'Coldplay: Music of the Spheres World Tour Live in Jakarta', 'Pengalaman konser megah kelas dunia menghadirkan pertunjukan tata cahaya spektakuler dan lagu-lagu hits Coldplay.', 'Rock', 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80', '2026-11-15', '19:30:00', 'PUBLISHED', 1),
(2, 1, 'Sheila On 7: Tunggu Aku Di Jakarta 2026', 'Konser tunggal Sheila On 7 menyapa ribuan Sheila Gank di Jakarta dengan nostalgia lagu-lagu legendaris.', 'Pop', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80', '2026-09-20', '19:00:00', 'PUBLISHED', 1),
(3, 2, 'Hindia: Menari Dengan Bayangan Tour Bandung', 'Konser intim Hindia membawakan album Menari Dengan Bayangan & Menari Dalam Duka di Sabuga Bandung.', 'Indie', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80', '2026-08-30', '18:30:00', 'PUBLISHED', 1);

-- ----------------------------------------------------------------------------
-- 6. SEED CONCERT_ARTISTS (LINE-UP)
-- ----------------------------------------------------------------------------
INSERT INTO `concert_artists` (`concert_id`, `artist_id`, `performance_order`) VALUES
(1, 1, 1),
(2, 2, 1),
(3, 4, 1);

-- ----------------------------------------------------------------------------
-- 7. SEED TICKET_CATEGORIES
-- ----------------------------------------------------------------------------
INSERT INTO `ticket_categories` (`id`, `concert_id`, `name`, `description`, `price`, `total_quota`, `available_quota`, `type`) VALUES
(1, 1, 'Ultimate Experience (VIP)', 'Seated Numbered, Backstage Tour, Exclusive Merchandise Package', 11000000.00, 500, 498, 'SEATED'),
(2, 1, 'My Universe (CAT 1)', 'Seated Numbered Lower Tribune', 5500000.00, 5000, 4995, 'SEATED'),
(3, 1, 'Festival Standing (Free Standing)', 'Standing Front Stage Area', 3500000.00, 15000, 14980, 'FESTIVAL'),
(4, 2, 'VIP Standing', 'Standing paling depan dekat stage utama', 1200000.00, 2000, 1990, 'FESTIVAL'),
(5, 2, 'Festival A', 'Standing area tengah', 750000.00, 5000, 4985, 'FESTIVAL'),
(6, 3, 'Presale Festival', 'Standing Sabuga Main Hall', 250000.00, 1000, 950, 'FESTIVAL');

-- ----------------------------------------------------------------------------
-- 8. SEED PROMOS
-- ----------------------------------------------------------------------------
INSERT INTO `promos` (`id`, `code`, `discount_type`, `discount_value`, `min_purchase`, `max_discount`, `quota`, `used_count`, `valid_until`, `is_active`) VALUES
(1, 'CONCERT50', 'NOMINAL', 50000.00, 500000.00, 50000.00, 100, 1, '2026-12-31 23:59:59', 1),
(2, 'EARLYBIRD10', 'PERCENTAGE', 10.00, 250000.00, 100000.00, 50, 0, '2026-12-31 23:59:59', 1);

-- ----------------------------------------------------------------------------
-- 9. SEED ORDERS
-- ----------------------------------------------------------------------------
INSERT INTO `orders` (`id`, `order_number`, `user_id`, `promo_id`, `total_ticket_count`, `subtotal`, `discount_amount`, `total_amount`, `status`, `holding_expires_at`, `created_at`) VALUES
(1, 'CH-20260729-00001', 2, 1, 2, 7000000.00, 50000.00, 6950000.00, 'PAID', '2026-07-29 16:00:00', '2026-07-29 15:30:00'),
(2, 'CH-20260729-00002', 3, NULL, 1, 1200000.00, 0.00, 1200000.00, 'PENDING_VERIFICATION', '2026-07-29 16:15:00', '2026-07-29 15:40:00');

-- ----------------------------------------------------------------------------
-- 10. SEED ORDER_ITEMS
-- ----------------------------------------------------------------------------
INSERT INTO `order_items` (`id`, `order_id`, `ticket_category_id`, `quantity`, `unit_price`, `subtotal`) VALUES
(1, 1, 3, 2, 3500000.00, 7000000.00),
(2, 2, 4, 1, 1200000.00, 1200000.00);

-- ----------------------------------------------------------------------------
-- 11. SEED TICKET_HOLDERS
-- ----------------------------------------------------------------------------
INSERT INTO `ticket_holders` (`id`, `order_item_id`, `holder_name`, `holder_identity_number`, `holder_email`, `holder_phone`, `ticket_code`, `qr_code_hash`, `is_checked_in`) VALUES
(1, 1, 'Budi Santoso', '3171012345670001', 'budi@gmail.com', '081298765432', 'TK-COLDPLAY-001', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 0),
(2, 1, 'Agus Setiawan', '3171012345670002', 'agus@gmail.com', '081298765433', 'TK-COLDPLAY-002', 'f4c8996fb92427ae41e4649b934ca495991b7852b855e3b0c44298fc1c149afb', 0);

-- ----------------------------------------------------------------------------
-- 12. SEED PAYMENT_PROOFS
-- ----------------------------------------------------------------------------
INSERT INTO `payment_proofs` (`id`, `order_id`, `image_url`, `sender_account_name`, `notes`, `verification_status`, `verified_at`, `verified_by`) VALUES
(1, 1, '/uploads/proofs/proof-001.jpg', 'Budi Santoso', 'Transfer Mandiri via m-Banking', 'APPROVED', '2026-07-29 15:35:00', 1),
(2, 2, '/uploads/proofs/proof-002.jpg', 'Siti Rahma', 'Transfer BCA via m-Banking', 'PENDING', NULL, NULL);

-- ----------------------------------------------------------------------------
-- 13. SEED FAVORITES
-- ----------------------------------------------------------------------------
INSERT INTO `favorites` (`user_id`, `concert_id`) VALUES
(2, 1),
(2, 2),
(3, 1);

-- ----------------------------------------------------------------------------
-- 14. SEED NOTIFICATIONS
-- ----------------------------------------------------------------------------
INSERT INTO `notifications` (`id`, `user_id`, `title`, `message`, `type`, `is_read`) VALUES
(1, 2, 'Pembayaran Berhasil Verified', 'Selamat! Pembayaran order CH-20260729-00001 telah diverifikasi. E-Ticket Anda sudah dapat diunduh.', 'PAYMENT_UPDATE', 1),
(2, 3, 'Bukti Pembayaran Diterima', 'Bukti pembayaran order CH-20260729-00002 sedang diverifikasi oleh tim admin kami.', 'PAYMENT_UPDATE', 0);
