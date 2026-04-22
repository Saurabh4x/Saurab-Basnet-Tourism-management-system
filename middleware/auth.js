const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) return res.status(401).json({ message: 'Not authorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalid' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  res.status(403).json({ message: 'Admin access required' });
};

const agencyOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === 'agency' || req.user.role === 'admin')) return next();
  res.status(403).json({ message: 'Access denied' });
};

const hotelOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === 'hotel' || req.user.role === 'admin')) return next();
  res.status(403).json({ message: 'Access denied' });
};

module.exports = { protect, admin, agencyOrAdmin, hotelOrAdmin };