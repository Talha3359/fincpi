/**
 * Initialize Admin User Script
 * Creates the default admin account in the database
 * Run with: node scripts/init-admin.js
 */

const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'fincpi.db');
const db = new Database(dbPath);

async function initAdmin() {
  console.log('🔐 Initializing admin user...\n');

  const adminEmail = 'admin@fincpi.com';
  const adminPassword = '@Abc123456';
  const adminName = 'Admin';

  try {
    // Check if admin already exists
    const existingAdmin = db.prepare('SELECT * FROM users WHERE email = ?').get(adminEmail);

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
      console.log(`   Email: ${adminEmail}`);
      console.log(`   Role: ${existingAdmin.role}`);
      
      // Update to admin role if not already
      if (existingAdmin.role !== 'admin') {
        db.prepare('UPDATE users SET role = ? WHERE email = ?').run('admin', adminEmail);
        console.log('✅ Updated existing user to admin role');
      }
    } else {
      // Hash password
      const hashedPassword = await bcrypt.hash(adminPassword, 10);

      // Create admin user
      const result = db.prepare(
        'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)'
      ).run(adminEmail, hashedPassword, adminName, 'admin');

      console.log('✅ Admin user created successfully!');
      console.log(`   User ID: ${result.lastInsertRowid}`);
    }

    console.log('\n━'.repeat(40));
    console.log('📋 Admin Credentials:');
    console.log('━'.repeat(40));
    console.log(`   Email:    ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log('━'.repeat(40));
    console.log('\n🚀 Admin panel: http://localhost:3000/admin/login');
    console.log('━'.repeat(40));

  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
    process.exit(1);
  } finally {
    db.close();
  }
}

initAdmin();
