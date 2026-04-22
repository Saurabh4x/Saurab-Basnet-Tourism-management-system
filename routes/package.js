const express = require('express');
const router = express.Router();
const Package = require('../models/Package');
const { protect, agencyOrAdmin } = require('../middleware/auth');

// Create package (agency only)
router.post('/', protect, agencyOrAdmin, async (req, res) => {
  req.body.agency = req.user._id;
  try {
    const pkg = await Package.create(req.body);
    res.status(201).json(pkg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all packages
router.get('/', async (req, res) => {
  try {
    const { destination, minPrice, maxPrice } = req.query;
    let query = {};
    if (destination) query.destination = new RegExp(destination, 'i');
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    const packages = await Package.find(query).populate('agency', 'name email');
    res.json(packages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single package
router.get('/:id', async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id).populate('agency', 'name');
    if (!pkg) return res.status(404).json({ message: 'Package not found' });
    res.json(pkg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update / Delete (own package or admin)
router.put('/:id', protect, agencyOrAdmin, async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.status(404).json({ message: 'Not found' });
    if (pkg.agency.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const updated = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', protect, agencyOrAdmin, async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.status(404).json({ message: 'Not found' });
    if (pkg.agency.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await pkg.deleteOne();
    res.json({ message: 'Package removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;