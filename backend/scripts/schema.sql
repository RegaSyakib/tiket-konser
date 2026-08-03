-- ============================================================================
-- ConcertHub Database DDL Schema Script (MySQL2 Compatible)
-- Engine: InnoDB, Charset: utf8mb4, Collation: utf8mb4_unicode_ci
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `concerthub_db` 
  DEFAULT CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci;

USE `concerthub_db`;

-- Drop tables if exists (in reverse dependency order)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `notifications`;
DROP TABLE IF EXISTS `favorites`;
DROP TABLE IF EXISTS `payment_proofs`;
DROP TABLE IF EXISTS `ticket_holders`;
DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `promos`;
DROP TABLE IF EXISTS `ticket_categories`;
DROP TABLE IF EXISTS `concert_artists`;
DROP TABLE IF EXISTS `concerts`;
DROP TABLE IF EXISTS `artists`;
DROP TABLE IF EXISTS `venues`;
DROP TABLE IF EXISTS `cities`;
DROP TABLE IF EXISTS `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- 1. USERS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(20) DEFAULT NULL,
  `role` ENUM('ADMIN', 'CUSTOMER') NOT NULL DEFAULT 'CUSTOMER',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_users_email` (`email`),
  INDEX `idx_users_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. CITIES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `cities` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL UNIQUE,
  `province` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_cities_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. VENUES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `venues` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `city_id` INT NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `address` TEXT NOT NULL,
  `capacity` INT NOT NULL CHECK (`capacity` > 0),
  `google_maps_embed` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`city_id`) REFERENCES `cities`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX `idx_venues_city` (`city_id`),
  INDEX `idx_venues_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. ARTISTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `artists` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `bio` TEXT DEFAULT NULL,
  `photo_url` VARCHAR(255) DEFAULT NULL,
  `social_media_links` JSON DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_artists_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. CONCERTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `concerts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `venue_id` INT NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `description` LONGTEXT NOT NULL,
  `genre` VARCHAR(50) NOT NULL,
  `banner_url` VARCHAR(255) NOT NULL,
  `event_date` DATE NOT NULL,
  `event_time` TIME NOT NULL,
  `status` ENUM('DRAFT', 'PUBLISHED', 'SOLD_OUT', 'CANCELLED', 'FINISHED') DEFAULT 'DRAFT',
  `is_sales_open` BOOLEAN DEFAULT TRUE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`venue_id`) REFERENCES `venues`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX `idx_concerts_venue` (`venue_id`),
  INDEX `idx_concerts_title` (`title`),
  INDEX `idx_concerts_genre` (`genre`),
  INDEX `idx_concerts_date` (`event_date`),
  INDEX `idx_concerts_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. CONCERT_ARTISTS (JUNCTION TABLE FOR LINE-UP)
-- ----------------------------------------------------------------------------
CREATE TABLE `concert_artists` (
  `concert_id` INT NOT NULL,
  `artist_id` INT NOT NULL,
  `performance_order` INT DEFAULT 1,
  PRIMARY KEY (`concert_id`, `artist_id`),
  FOREIGN KEY (`concert_id`) REFERENCES `concerts`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`artist_id`) REFERENCES `artists`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_ca_concert` (`concert_id`),
  INDEX `idx_ca_artist` (`artist_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 7. TICKET_CATEGORIES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `ticket_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `concert_id` INT NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `price` DECIMAL(12, 2) NOT NULL CHECK (`price` >= 0),
  `total_quota` INT NOT NULL CHECK (`total_quota` >= 0),
  `available_quota` INT NOT NULL CHECK (`available_quota` >= 0),
  `type` ENUM('SEATED', 'FESTIVAL') DEFAULT 'FESTIVAL',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`concert_id`) REFERENCES `concerts`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_tc_concert` (`concert_id`),
  INDEX `idx_tc_quota` (`available_quota`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 8. PROMOS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `promos` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `discount_type` ENUM('PERCENTAGE', 'NOMINAL') NOT NULL,
  `discount_value` DECIMAL(12, 2) NOT NULL CHECK (`discount_value` > 0),
  `min_purchase` DECIMAL(12, 2) DEFAULT 0 CHECK (`min_purchase` >= 0),
  `max_discount` DECIMAL(12, 2) DEFAULT NULL,
  `quota` INT NOT NULL CHECK (`quota` >= 0),
  `used_count` INT DEFAULT 0 CHECK (`used_count` >= 0),
  `valid_until` DATETIME NOT NULL,
  `is_active` BOOLEAN DEFAULT TRUE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_promos_code` (`code`),
  INDEX `idx_promos_active` (`is_active`, `valid_until`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 9. ORDERS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_number` VARCHAR(50) NOT NULL UNIQUE,
  `user_id` INT NOT NULL,
  `promo_id` INT DEFAULT NULL,
  `total_ticket_count` INT NOT NULL CHECK (`total_ticket_count` > 0),
  `subtotal` DECIMAL(12, 2) NOT NULL CHECK (`subtotal` >= 0),
  `discount_amount` DECIMAL(12, 2) DEFAULT 0 CHECK (`discount_amount` >= 0),
  `total_amount` DECIMAL(12, 2) NOT NULL CHECK (`total_amount` >= 0),
  `status` ENUM('PENDING_PAYMENT', 'PENDING_VERIFICATION', 'PAID', 'REJECTED', 'CANCELLED', 'EXPIRED') DEFAULT 'PENDING_PAYMENT',
  `holding_expires_at` DATETIME NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  FOREIGN KEY (`promo_id`) REFERENCES `promos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  INDEX `idx_orders_user` (`user_id`),
  INDEX `idx_orders_number` (`order_number`),
  INDEX `idx_orders_status` (`status`),
  INDEX `idx_orders_holding` (`holding_expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 10. ORDER_ITEMS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `order_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT NOT NULL,
  `ticket_category_id` INT NOT NULL,
  `quantity` INT NOT NULL CHECK (`quantity` > 0),
  `unit_price` DECIMAL(12, 2) NOT NULL CHECK (`unit_price` >= 0),
  `subtotal` DECIMAL(12, 2) NOT NULL CHECK (`subtotal` >= 0),
  FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`ticket_category_id`) REFERENCES `ticket_categories`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX `idx_oi_order` (`order_id`),
  INDEX `idx_oi_ticket_cat` (`ticket_category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 11. TICKET_HOLDERS TABLE (PHYSICAL HOLDER & E-TICKET QR)
-- ----------------------------------------------------------------------------
CREATE TABLE `ticket_holders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_item_id` INT NOT NULL,
  `holder_name` VARCHAR(100) NOT NULL,
  `holder_identity_number` VARCHAR(50) NOT NULL,
  `holder_email` VARCHAR(100) NOT NULL,
  `holder_phone` VARCHAR(20) NOT NULL,
  `ticket_code` VARCHAR(100) NOT NULL UNIQUE,
  `qr_code_hash` TEXT NOT NULL,
  `is_checked_in` BOOLEAN DEFAULT FALSE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`order_item_id`) REFERENCES `order_items`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_th_order_item` (`order_item_id`),
  INDEX `idx_th_code` (`ticket_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 12. PAYMENT_PROOFS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `payment_proofs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT NOT NULL,
  `image_url` VARCHAR(255) NOT NULL,
  `sender_account_name` VARCHAR(100) NOT NULL,
  `notes` TEXT DEFAULT NULL,
  `verification_status` ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
  `verified_at` DATETIME DEFAULT NULL,
  `verified_by` INT DEFAULT NULL,
  `rejection_reason` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`verified_by`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  INDEX `idx_pp_order` (`order_id`),
  INDEX `idx_pp_status` (`verification_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 13. FAVORITES TABLE (WISHLIST)
-- ----------------------------------------------------------------------------
CREATE TABLE `favorites` (
  `user_id` INT NOT NULL,
  `concert_id` INT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`, `concert_id`),
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`concert_id`) REFERENCES `concerts`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_fav_user` (`user_id`),
  INDEX `idx_fav_concert` (`concert_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 14. NOTIFICATIONS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `notifications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `type` VARCHAR(50) NOT NULL,
  `is_read` BOOLEAN DEFAULT FALSE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_notif_user` (`user_id`),
  INDEX `idx_notif_read` (`is_read`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 15. CHAT_MESSAGES TABLE (CUSTOMER SUPPORT THREADS)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `chat_messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `sender_id` INT NOT NULL,
  `message` TEXT NOT NULL,
  `is_admin_reply` BOOLEAN DEFAULT FALSE,
  `is_read` BOOLEAN DEFAULT FALSE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`sender_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_cm_user` (`user_id`),
  INDEX `idx_cm_read` (`is_read`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
