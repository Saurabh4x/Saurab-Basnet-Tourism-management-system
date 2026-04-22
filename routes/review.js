const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const { protect } = require('../middleware/auth');

router.post('/', protect, async (req, res) => {
  req.body.user = req.user._id;
  try {
    const review = await Review.create(req.body);
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:itemType/:itemId', async (req, res) => {
  try {
    const reviews = await Review.find({
      itemType: req.params.itemType,
      itemId: req.params.itemId
    }).populate('user', 'name');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;