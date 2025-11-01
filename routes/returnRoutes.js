const express = require('express');
const router = express.Router();
const Borrow = require('../models/Borrow');
const Return = require('../models/Return');
const Book = require('../models/Book');
const protect = require('../middleware/authMiddleware');

// Return book
router.post('/', protect, async (req, res) => {
  const { username, bookid } = req.body;
  const borrowRecord = await Borrow.findOne({ bookid });

  if (!borrowRecord) return res.json({ message: 'No borrow record found' });

  const fine = new Date() > borrowRecord.duedate ? 50 : 0;

  const returnRecord = new Return({
    username,
    bookid,
    duedate: borrowRecord.duedate,
    fine
  });
  await returnRecord.save();

  await Borrow.deleteOne({ bookid });
  await Book.findByIdAndUpdate(bookid, { available: true });

  res.json({ message: `Book returned successfully, Fine: ₹${fine}` });
});

module.exports = router;
