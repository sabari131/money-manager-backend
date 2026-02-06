const express = require("express");
const router = express.Router();
const db = require("../db");

// Add transaction
router.post("/", (req, res) => {
  const { type, category, division, description, amount, date } = req.body;
  db.run(
    `INSERT INTO transactions (type, category, division, description, amount, date) VALUES (?, ?, ?, ?, ?, ?)`,
    [type, category, division, description, amount, date],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Get all transactions
router.get("/", (req, res) => {
  db.all(`SELECT * FROM transactions`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Filter by date range
router.get("/filter", (req, res) => {
  const { start, end } = req.query;
  db.all(
    `SELECT * FROM transactions WHERE date BETWEEN ? AND ?`,
    [start, end],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

module.exports = router;
