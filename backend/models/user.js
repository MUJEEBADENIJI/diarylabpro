const db = require("../config/db");

// Create table if it doesn't exist
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullName TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    purpose TEXT,
    acceptedSubscription INTEGER DEFAULT 0
  )
`);

module.exports = db;
