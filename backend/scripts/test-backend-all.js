const { registerUser, loginUser } = require('../src/services/auth.service');
const { getAllCities, createCity } = require('../src/services/city.service');
const { getAllVenues, createVenue } = require('../src/services/venue.service');
const { getAllArtists, createArtist } = require('../src/services/artist.service');
const { getAllConcerts, getConcertById, createConcert, toggleConcertSales } = require('../src/services/concert.service');
const { createTicketCategory, adjustTicketQuota } = require('../src/services/ticket.service');
const { createPromo, validatePromoCode } = require('../src/services/promo.service');
const { createOrder, uploadPaymentProof, verifyPayment, getOrderDetail } = require('../src/services/order.service');
const { getAdminDashboardSummary, getSalesAnalytics, getUserNotifications } = require('../src/services/dashboard.service');
const pool = require('../src/lib/db');

async function testEntireBackend() {
  console.log('================================================================');
  console.log('🚀 COMPREHENSIVE BACKEND API INTEGRATION TEST (PHASE 3)');
  console.log('================================================================\n');

  try {
    const timestamp = Date.now();

    // 1. Auth Test
    console.log('1️⃣ Testing Authentication Module...');
    const adminAuth = await loginUser({ email: 'admin@concerthub.com', password: 'password123' });
    console.log('   ✅ Admin Login Success (Role:', adminAuth.user.role, ')');

    const customerAuth = await loginUser({ email: 'budi@gmail.com', password: 'password123' });
    console.log('   ✅ Customer Login Success (User ID:', customerAuth.user.id, ')');

    // 2. Master Data (City, Venue, Artist)
    console.log('\n2️⃣ Testing Master Data CRUD (City, Venue, Artist)...');
    const newCity = await createCity({ name: `Test City ${timestamp}`, province: 'Jawa Barat' });
    console.log('   ✅ City Created:', newCity.name);

    const newVenue = await createVenue({
      city_id: newCity.id,
      name: `Test Arena ${timestamp}`,
      address: 'Jl. Test No 123',
      capacity: 5000,
    });
    console.log('   ✅ Venue Created:', newVenue.name);

    const newArtist = await createArtist({
      name: `Test Band ${timestamp}`,
      bio: 'Popular rock band',
      photo_url: '/uploads/test.jpg',
    });
    console.log('   ✅ Artist Created:', newArtist.name);

    // 3. Concerts & Tickets
    console.log('\n3️⃣ Testing Concert & Ticket Categories Engine...');
    const newConcert = await createConcert({
      venue_id: newVenue.id,
      title: `Grand Music Fest ${timestamp}`,
      description: 'Super awesome music festival experience',
      genre: 'Rock',
      banner_url: '/uploads/banner.jpg',
      event_date: '2026-12-25',
      event_time: '20:00:00',
      status: 'PUBLISHED',
      is_sales_open: true,
      artist_ids: [newArtist.id],
    });
    console.log('   ✅ Concert Created:', newConcert.title);

    const newCategory = await createTicketCategory({
      concert_id: newConcert.id,
      name: 'VIP Front Row',
      description: 'Best seats in front of stage',
      price: 1500000.00,
      total_quota: 50,
      type: 'SEATED',
    });
    console.log('   ✅ Ticket Category Created:', newCategory.name, '(Price: Rp', newCategory.price, ')');

    // 4. Promo Voucher
    console.log('\n4️⃣ Testing Promo Voucher Engine...');
    const promoCode = `PROMO${timestamp.toString().slice(-4)}`;
    const newPromo = await createPromo({
      code: promoCode,
      discount_type: 'NOMINAL',
      discount_value: 100000.00,
      min_purchase: 500000.00,
      quota: 10,
      valid_until: '2026-12-31 23:59:59',
    });
    console.log('   ✅ Promo Code Created:', newPromo.code);

    const promoValidation = await validatePromoCode({ code: promoCode, total_amount: 1500000.00 });
    console.log('   ✅ Promo Validation Passed (Discount: Rp', promoValidation.calculated_discount, ')');

    // 5. Booking Order & Holding Seat Engine (15-min timer)
    console.log('\n5️⃣ Testing Booking & 15-Minute Holding Seat Engine...');
    const newOrder = await createOrder(customerAuth.user.id, {
      promo_code: promoCode,
      items: [
        {
          ticket_category_id: newCategory.id,
          quantity: 2,
          holders: [
            { name: 'Budi Santoso', identity_number: '3171012345670001', email: 'budi@gmail.com', phone: '081298765432' },
            { name: 'Siti Rahma', identity_number: '3171012345670002', email: 'siti@gmail.com', phone: '081311223344' },
          ],
        },
      ],
    });

    console.log('   ✅ Booking Order Created!');
    console.log('   📦 Order Number:', newOrder.order_number);
    console.log('   ⏳ Status:', newOrder.status);
    console.log('   ⏰ Holding Expires At:', newOrder.holding_expires_at);
    console.log('   💰 Total Amount (After Promo): Rp', newOrder.total_amount);

    // 6. Payment Upload & Verification (Issuing E-Tickets)
    console.log('\n6️⃣ Testing Payment Proof Upload & E-Ticket QR Generation...');
    const proofedOrder = await uploadPaymentProof(newOrder.id, customerAuth.user.id, {
      image_url: '/uploads/proofs/test-proof.jpg',
      sender_account_name: 'Budi Santoso',
      notes: 'Transfer via BCA Mobile',
    });
    console.log('   ✅ Payment Proof Uploaded (Status:', proofedOrder.status, ')');

    const verifiedOrder = await verifyPayment(newOrder.id, adminAuth.user.id, {
      status: 'APPROVED',
    });
    console.log('   ✅ Admin Approved Payment! (Status:', verifiedOrder.status, ')');

    // Verify Official E-Tickets with QR hashes
    const fullOrderDetails = await getOrderDetail(newOrder.id, adminAuth.user);
    console.log('   🎫 Issued E-Tickets Count:', fullOrderDetails.items[0].holders.length);
    fullOrderDetails.items[0].holders.forEach((holder, idx) => {
      console.log(`      Holder ${idx + 1}: ${holder.holder_name} | Code: ${holder.ticket_code}`);
    });

    // 7. Admin Dashboard & Analytics
    console.log('\n7️⃣ Testing Admin Dashboard Summary & Sales Analytics...');
    const summary = await getAdminDashboardSummary();
    console.log('   📊 Total Revenue: Rp', summary.total_revenue);
    console.log('   🎟️ Total Tickets Sold:', summary.total_tickets_sold);
    console.log('   ⏳ Pending Verifications:', summary.pending_verifications);
    console.log('   🎸 Active Concerts:', summary.active_concerts);

    const analytics = await getSalesAnalytics();
    console.log('   📈 Sales Analytics fetched (Daily records:', analytics.daily_sales.length, ')');

    // 8. Notifications
    console.log('\n8️⃣ Testing User Notifications...');
    const notifications = await getUserNotifications(customerAuth.user.id);
    console.log('   🔔 Customer Notifications Count:', notifications.length);
    console.log('   📩 Latest Notification:', notifications[0]?.title);

    console.log('\n================================================================');
    console.log('🎉 PHASE 3 BACKEND REST API 100% COMPLETED & TESTED SUCCESSFUL!');
    console.log('================================================================\n');

  } catch (error) {
    console.error('❌ Backend Integration Test Error:', error);
  } finally {
    await pool.end();
  }
}

testEntireBackend();
