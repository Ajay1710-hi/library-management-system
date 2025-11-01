const express = require('express');
const router = express.Router();
const Borrow = require('../models/Borrow');
const Book = require('../models/Book');
const protect = require('../middleware/authMiddleware');

// Borrow book
router.post('/', protect, async (req, res) => {
  const { username, bookid } = req.body;
  const book = await Book.findById(bookid);
  if (!book.available) return res.json({ message: 'Book already borrowed' });

  const borrow = new Borrow({ username, bookid });
  await borrow.save();

  book.available = false;
  await book.save();

  res.json({ message: 'Book borrowed successfully' });
});

module.exports = router;
