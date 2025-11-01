const mongoose = require('mongoose');

const returnSchema = new mongoose.Schema({
  username: String,
  bookid: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', unique: true },
  duedate: Date,
  fine: Number
}, { timestamps: true });

module.exports = mongoose.model('Return', returnSchema);
