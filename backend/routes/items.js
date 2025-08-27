const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const { v4: uuidv4 } = require('uuid');

// POST: Report a new item
router.post('/', async (req, res) => {
  try {
    const { itemName, description, status, reporterName, contactInfo } = req.body;
    if (!itemName || !description || !status || !reporterName || !contactInfo) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const item = new Item({
      itemId: uuidv4(),
      itemName,
      description,
      status,
      reporterName,
      contactInfo
    });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET: Get all items (with optional status filter)
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const items = await Item.find(query);
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET: Get single item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findOne({ itemId: req.params.id });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT: Update an item
router.put('/:id', async (req, res) => {
  try {
    const { itemName, description, status, reporterName, contactInfo } = req.body;
    if (!itemName || !description || !status || !reporterName || !contactInfo) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const item = await Item.findOneAndUpdate(
      { itemId: req.params.id },
      { itemName, description, status, reporterName, contactInfo },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE: Remove an item
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findOneAndDelete({ itemId: req.params.id });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;