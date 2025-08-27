const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  itemId: { type: String, required: true, unique: true },
  itemName: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, required: true, enum: ['Lost', 'Found'] },
  dateReported: { type: Date, default: Date.now },
  reporterName: { type: String, required: true },
  contactInfo: { type: String, required: true }
});

module.exports = mongoose.model('Item', itemSchema);