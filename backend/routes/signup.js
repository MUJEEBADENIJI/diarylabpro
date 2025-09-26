const express = require("express");
const router = express.Router();

// POST /api/signup
router.post("/signup", (req, res) => {
  const { fullName, email, purpose, acceptedSubscription } = req.body;

  if (!fullName || !email) {
    return res.status(400).json({ error: "Full name and email required" });
  }

  // Here you can save to your database later
  const user = { fullName, email, purpose, acceptedSubscription };

  res.json({
    message: "✅ Signup successful",
    user
  });
});

module.exports = router;
