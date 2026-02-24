import Database from 'better-sqlite3'
import path from 'path'

const dbPath = path.join(process.cwd(), 'fincpi.db')
const db = new Database(dbPath)

// Initialize database schema
export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS saved_indices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      index_slug TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(user_id, index_slug)
    );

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

    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
    CREATE INDEX IF NOT EXISTS idx_saved_indices_user ON saved_indices(user_id);
    CREATE INDEX IF NOT EXISTS idx_payments_user ON payments(user_id);
    CREATE INDEX IF NOT EXISTS idx_payments_session ON payments(stripe_session_id);
  `)
}

// User operations
export const getUserByEmail = (email: string) => {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?')
  return stmt.get(email) as any
}

export const createUser = (email: string, password: string, name: string) => {
  const stmt = db.prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)')
  const result = stmt.run(email, password, name)
  return result.lastInsertRowid
}

export const getUserById = (id: number) => {
  const stmt = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?')
  return stmt.get(id) as any
}

export const getAllUsers = () => {
  const stmt = db.prepare('SELECT id, email, name, role, created_at FROM users ORDER BY created_at DESC')
  return stmt.all() as any[]
}

export const updateUserRole = (userId: number, role: string) => {
  const stmt = db.prepare('UPDATE users SET role = ? WHERE id = ?')
  return stmt.run(role, userId)
}

// Payment operations
export const createPayment = (userId: number, sessionId: string, planName: string, amount: number, status: string = 'completed') => {
  const stmt = db.prepare('INSERT INTO payments (user_id, stripe_session_id, plan_name, amount, status) VALUES (?, ?, ?, ?, ?)')
  const result = stmt.run(userId, sessionId, planName, amount, status)
  return result.lastInsertRowid
}

export const getAllPayments = () => {
  const stmt = db.prepare(`
    SELECT p.*, u.email, u.name 
    FROM payments p
    LEFT JOIN users u ON p.user_id = u.id
    ORDER BY p.created_at DESC
  `)
  return stmt.all() as any[]
}

export const getPaymentsByUser = (userId: number) => {
  const stmt = db.prepare('SELECT * FROM payments WHERE user_id = ? ORDER BY created_at DESC')
  return stmt.all(userId) as any[]
}

export const updatePaymentStatus = (paymentId: number, status: string) => {
  const stmt = db.prepare('UPDATE payments SET status = ? WHERE id = ?')
  return stmt.run(status, paymentId)
}

// Saved indices operations
export const getSavedIndices = (userId: number) => {
  const stmt = db.prepare('SELECT * FROM saved_indices WHERE user_id = ? ORDER BY created_at DESC')
  return stmt.all(userId) as any[]
}

export const saveIndex = (userId: number, indexSlug: string) => {
  try {
    const stmt = db.prepare('INSERT INTO saved_indices (user_id, index_slug) VALUES (?, ?)')
    const result = stmt.run(userId, indexSlug)
    return result.lastInsertRowid
  } catch (error) {
    return null // Already exists
  }
}

export const removeSavedIndex = (userId: number, indexSlug: string) => {
  const stmt = db.prepare('DELETE FROM saved_indices WHERE user_id = ? AND index_slug = ?')
  return stmt.run(userId, indexSlug)
}

// Initialize database on import
initDatabase()

export default db
