import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import * as schema from "@shared/schema";

// Create in-memory database for testing (no setup required)
const sqlite = new Database(':memory:');

// Enable foreign keys for SQLite
sqlite.pragma('foreign_keys = ON');

export const db = drizzle(sqlite, { schema });

// Initialize database with schema
async function initializeDatabase() {
  // Create tables manually since we're using in-memory DB
  createTables();
  console.log("Database initialized with in-memory SQLite");
  
  // Seed with sample data for testing
  await seedTestData();
}

// Create tables manually for in-memory database
function createTables() {
  // Create sessions table
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      sid TEXT PRIMARY KEY,
      sess TEXT NOT NULL,
      expire INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS IDX_session_expire ON sessions(expire);
  `);

  // Create users table
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY NOT NULL,
      email TEXT UNIQUE,
      first_name TEXT,
      last_name TEXT,
      profile_image_url TEXT,
      bio TEXT,
      wallet_address TEXT,
      created_at INTEGER DEFAULT (strftime('%s', 'now') * 1000),
      updated_at INTEGER DEFAULT (strftime('%s', 'now') * 1000)
    );
  `);

  // Create posts table
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      image_url TEXT,
      is_deleted INTEGER DEFAULT 0,
      created_at INTEGER DEFAULT (strftime('%s', 'now') * 1000),
      updated_at INTEGER DEFAULT (strftime('%s', 'now') * 1000)
    );
  `);

  // Create likes table
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS likes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      created_at INTEGER DEFAULT (strftime('%s', 'now') * 1000)
    );
  `);

  // Create follows table
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS follows (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      follower_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      following_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER DEFAULT (strftime('%s', 'now') * 1000)
    );
  `);

  // Create comments table
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      is_deleted INTEGER DEFAULT 0,
      created_at INTEGER DEFAULT (strftime('%s', 'now') * 1000)
    );
  `);
}

// Seed database with test data for QA testing
async function seedTestData() {
  try {
    // Create test users
    await db.insert(schema.users).values([
      {
        id: "test1",
        email: "alice@example.com",
        firstName: "Alice",
        lastName: "Johnson",
        bio: "QA Test User 1 - Testing various scenarios",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      {
        id: "test2",
        email: "bob@example.com", 
        firstName: "Bob",
        lastName: "Smith",
        bio: "QA Test User 2 - Web3 enthusiast",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      {
        id: "test3",
        email: "charlie@example.com",
        firstName: "Charlie",
        lastName: "Wilson", 
        bio: "QA Test User 3 - Social media lover",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }
    ]);

    // Create test posts  
    await db.insert(schema.posts).values([
      {
        userId: "test1",
        content: "Welcome to Web3Social! 🚀 This is a test post for QA validation.",
        imageUrl: null,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      {
        userId: "test2", 
        content: "Just connected my MetaMask wallet! Testing Web3 integration 💰",
        imageUrl: null,
        createdAt: Date.now() - 3600000, // 1 hour ago
        updatedAt: Date.now() - 3600000,
      },
      {
        userId: "test3",
        content: "Testing the social features - likes, comments, and follows! 👥",
        imageUrl: null,
        createdAt: Date.now() - 7200000, // 2 hours ago
        updatedAt: Date.now() - 7200000,
      }
    ]);

    console.log("Test data seeded successfully");
  } catch (error) {
    console.log("Test data seeding error:", error);
  }
}

// Initialize on module load
initializeDatabase();