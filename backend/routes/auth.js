// backend/routes/auth.js
const express = require("express");
const router = express.Router();
const db = require("../models/user"); // Your SQLite db connection
const bcrypt = require("bcrypt");

// =================== SIGNUP ===================
router.post("/signup", async (req, res) => {
  const { fullName, email, purpose, acceptedSubscription, password } = req.body;

  if (!fullName || !email || !purpose || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    // ✅ Check if user already exists
    db.get("SELECT * FROM users WHERE email = ?", [email], async (err, existingUser) => {
      if (err) return res.status(500).json({ error: "Database error" });
      if (existingUser) return res.status(400).json({ error: "Email already registered" });

      const hashedPassword = await bcrypt.hash(password, 10);

      const query = `
        INSERT INTO users (fullName, email, purpose, acceptedSubscription, password)
        VALUES (?, ?, ?, ?, ?)
      `;

      db.run(
        query,
        [fullName, email, purpose, acceptedSubscription ? 1 : 0, hashedPassword],
        function (err) {
          if (err) {
            return res.status(500).json({ error: "Failed to register user" });
          }

          res.json({
            message: "Signup successful!",
            user: {
              id: this.lastID,
              fullName,
              email,
              purpose,
              acceptedSubscription,
            },
          });
        }
      );
    });
  } catch (err) {
    res.status(500).json({ error: "Error hashing password" });
  }
});

// =================== LOGIN ===================
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!user) return res.status(401).json({ error: "Invalid email or password" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid email or password" });

    res.json({
      message: "Login successful",
      user: { id: user.id, fullName: user.fullName, email: user.email },
    });
  });
});

module.exports = router;
