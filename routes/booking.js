const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Package = require('../models/Package');
const Hotel = require('../models/Hotel');
const { protect } = require('../middleware/auth');

router.post('/', protect, async (req, res) => {
  const { type, itemId } = req.body;
  try {
    let item;
    if (type === 'package') item = await Package.findById(itemId);
    if (type === 'hotel') item = await Hotel.findById(itemId);

    if (!item) return res.status(404).json({ message: 'Item not found' });

    // Reduce availability (simplified)
    if (type === 'package' && item.seatsAvailable > 0) item.seatsAvailable--;
    if (type === 'hotel' && item.roomsAvailable > 0) item.roomsAvailable--;
    await item.save();

    const booking = await Booking.create({
      user: req.user._id,
      type,
      itemId,
      itemDetails: item.toObject()
    });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;