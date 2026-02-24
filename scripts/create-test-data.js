/**
 * Create Test Data Script
 * Populates the database with sample users and payments for testing
 * Run with: node scripts/create-test-data.js
 */

const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'fincpi.db');
const db = new Database(dbPath);

async function createTestData() {
  console.log('🎯 Creating test data...\n');

  try {
    // Create test users
    const testUsers = [
      { email: 'john.doe@example.com', name: 'John Doe', role: 'user' },
      { email: 'jane.smith@example.com', name: 'Jane Smith', role: 'user' },
      { email: 'bob.johnson@example.com', name: 'Bob Johnson', role: 'user' },
      { email: 'alice.williams@example.com', name: 'Alice Williams', role: 'user' },
      { email: 'charlie.brown@example.com', name: 'Charlie Brown', role: 'user' },
    ];

    console.log('Creating test users...');
    const defaultPassword = await bcrypt.hash('password123', 10);
    const userIds = [];

    for (const user of testUsers) {
      try {
        const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(user.email);
        
        if (!existing) {
          const result = db.prepare(
            'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)'
          ).run(user.email, defaultPassword, user.name, user.role);
          
          userIds.push(result.lastInsertRowid);
          console.log(`✅ Created user: ${user.name} (${user.email})`);
        } else {
          userIds.push(existing.id);
          console.log(`✓ User already exists: ${user.name}`);
        }
      } catch (err) {
        console.log(`⚠️  Skipping ${user.email}: ${err.message}`);
      }
    }

    // Create test payments
    console.log('\nCreating test payments...');
    const testPayments = [
      { userId: 0, planName: 'Professional', amount: 4900, status: 'completed' },
      { userId: 1, planName: 'Professional', amount: 4900, status: 'completed' },
      { userId: 2, planName: 'Professional', amount: 4900, status: 'completed' },
      { userId: 3, planName: 'Professional', amount: 4900, status: 'pending' },
      { userId: 4, planName: 'Professional', amount: 4900, status: 'completed' },
      { userId: 0, planName: 'Professional', amount: 4900, status: 'completed' },
    ];

    for (const payment of testPayments) {
      if (userIds[payment.userId]) {
        const sessionId = `ses_test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        db.prepare(
          'INSERT INTO payments (user_id, stripe_session_id, plan_name, amount, status) VALUES (?, ?, ?, ?, ?)'
        ).run(userIds[payment.userId], sessionId, payment.planName, payment.amount, payment.status);
        
        console.log(`✅ Created payment: $${payment.amount / 100} - ${payment.status}`);
      }
    }

    console.log('\n━'.repeat(40));
    console.log('✅ Test data created successfully!');
    console.log('━'.repeat(40));
    console.log('\n📊 Summary:');
    console.log(`   Users created: ${testUsers.length}`);
    console.log(`   Payments created: ${testPayments.length}`);
    console.log('\n🔐 Test user credentials:');
    console.log('   Email: john.doe@example.com (or any other test user)');
    console.log('   Password: password123');
    console.log('\n🚀 View in admin dashboard:');
    console.log('   http://localhost:3000/admin/dashboard');
    console.log('━'.repeat(40));

  } catch (error) {
    console.error('❌ Error creating test data:', error.message);
    process.exit(1);
  } finally {
    db.close();
  }
}

createTestData();
