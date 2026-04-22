const mongoose = require('mongoose');

const PackageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  destination: String,
  duration: String,
  price: { type: Number, required: true },
  seatsAvailable: { type: Number, required: true },
  images: [String],
  agency: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Package', PackageSchema);