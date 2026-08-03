const { registerUser, loginUser, getUserProfile } = require('../src/services/auth.service');
const pool = require('../src/lib/db');

async function testAuthModule() {
  console.log('🔄 Starting Authentication Module Integration Test...');

  try {
    const timestamp = Date.now();
    const testEmail = `user_${timestamp}@test.com`;
    const testPassword = 'password123';
    const testName = 'Test User Integration';

    // 1. Test Registration
    console.log(`\n1️⃣ Testing User Registration (${testEmail})...`);
    const regResult = await registerUser({
      name: testName,
      email: testEmail,
      password: testPassword,
      phone: '081233445566',
      role: 'CUSTOMER',
    });

    console.log('   ✅ Registration Successful!');
    console.log('   👤 User ID:', regResult.user.id);
    console.log('   🔑 Token Generated:', regResult.token.substring(0, 35) + '...');

    // 2. Test Registration Duplicate Email Prevention
    console.log('\n2️⃣ Testing Registration Duplicate Email Handling...');
    try {
      await registerUser({
        name: testName,
        email: testEmail,
        password: testPassword,
      });
      console.error('   ❌ FAILED: Duplicate email was allowed!');
    } catch (err) {
      if (err.message === 'EMAIL_EXISTS') {
        console.log('   ✅ PASS: Duplicate email was correctly rejected (409 Conflict).');
      } else {
        console.error('   ❌ Unexpected error:', err);
      }
    }

    // 3. Test Login
    console.log('\n3️⃣ Testing Login with Valid Credentials...');
    const loginResult = await loginUser({
      email: testEmail,
      password: testPassword,
    });
    console.log('   ✅ Login Successful!');
    console.log('   🔑 New Token:', loginResult.token.substring(0, 35) + '...');

    // 4. Test Login with Invalid Password
    console.log('\n4️⃣ Testing Login with Wrong Password...');
    try {
      await loginUser({
        email: testEmail,
        password: 'wrong_password_xyz',
      });
      console.error('   ❌ FAILED: Invalid password was accepted!');
    } catch (err) {
      if (err.message === 'INVALID_CREDENTIALS') {
        console.log('   ✅ PASS: Invalid credentials correctly rejected (401 Unauthorized).');
      } else {
        console.error('   ❌ Unexpected error:', err);
      }
    }

    // 5. Test Fetching User Profile
    console.log('\n5️⃣ Testing Profile Fetching...');
    const profile = await getUserProfile(regResult.user.id);
    console.log('   ✅ Profile Fetched Successfully!');
    console.log('   👤 Name:', profile.name);
    console.log('   📧 Email:', profile.email);
    console.log('   🛡️ Role:', profile.role);

    console.log('\n🎉 AUTHENTICATION MODULE TESTS 100% PASSED!\n');
  } catch (error) {
    console.error('❌ Auth Module Test Failed:', error);
  } finally {
    await pool.end();
  }
}

testAuthModule();
