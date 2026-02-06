const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database(":memory:"); // In-memory DB

// Create table
db.serialize(() => {
  db.run(`CREATE TABLE transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT, 
    category TEXT, 
    division TEXT, 
    description TEXT, 
    amount REAL, 
    date TEXT
  )`);
});

module.exports = db;
