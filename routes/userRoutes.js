const express = require('express');
const router = express.Router();
const User = require('../models/User');
const protect = require('../middleware/authMiddleware');

// ✅ Get all users
router.get('/', protect, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

module.exports = router;
