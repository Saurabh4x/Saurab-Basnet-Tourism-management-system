const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, admin } = require('../middleware/auth');

// Get pending approvals
router.get('/pending', protect, admin, async (req, res) => {
  const users = await User.find({ isApproved: false, role: { $in: ['agency', 'hotel'] } });
  res.json(users);
});

// Approve user
router.put('/approve/:id', protect, admin, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
  res.json(user);
});

module.exports = router;