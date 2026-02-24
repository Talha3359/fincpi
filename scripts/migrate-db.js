/**
 * Database Migration Script
 * Adds role column to users table and creates payments table
 * Run with: node scripts/migrate-db.js
 */

const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'fincpi.db');
const db = new Database(dbPath);

function migrate() {
  console.log('🔄 Running database migrations...\n');

  try {
    // Check if role column exists
    const tableInfo = db.prepare("PRAGMA table_info(users)").all();
    const hasRoleColumn = tableInfo.some(col => col.name === 'role');

    if (!hasRoleColumn) {
      console.log('Adding role column to users table...');
      db.prepare("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'").run();
      console.log('✅ Added role column');
    } else {
      console.log('✓ Role column already exists');
    }

    // Create payments table if it doesn't exist
    console.log('Creating payments table if not exists...');
    db.exec(`
      CREATE TABLE IF NOT EXISTS payments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        stripe_session_id TEXT,
        stripe_payment_intent TEXT,
        plan_name TEXT NOT NULL,
        amount INTEGER NOT NULL,
        currency TEXT DEFAULT 'usd',
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_payments_user ON payments(user_id);
      CREATE INDEX IF NOT EXISTS idx_payments_session ON payments(stripe_session_id);
      CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
    `);
    console.log('✅ Payments table created/verified');

    console.log('\n━'.repeat(40));
    console.log('✅ Database migration completed successfully!');
    console.log('━'.repeat(40));

  } catch (error) {
    console.error('❌ Migration error:', error.message);
    process.exit(1);
  } finally {
    db.close();
  }
}

migrate();
