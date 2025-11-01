const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const protect = require('../middleware/authMiddleware');



// Get all books
router.get('/', protect, async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Create new book
router.post('/create', protect, async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json({ message: 'Book added successfully' });
});

// Update book
router.put('/:id', protect, async (req, res) => {
  await Book.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: 'Book updated successfully' });
});

router.delete('/:id', protect, async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Error deleting book' });
  }
});

module.exports = router;
