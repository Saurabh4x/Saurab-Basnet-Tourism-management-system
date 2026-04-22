const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');
const { protect, hotelOrAdmin } = require('../middleware/auth');

router.post('/', protect, hotelOrAdmin, async (req, res) => {
  req.body.hotelOwner = req.user._id;
  try {
    const hotel = await Hotel.create(req.body);
    res.status(201).json(hotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const hotels = await Hotel.find({}).populate('hotelOwner', 'name');
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Not found' });
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;