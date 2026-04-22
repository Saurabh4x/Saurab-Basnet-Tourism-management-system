const mongoose = require('mongoose');

const HotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: String,
  description: String,
  pricePerNight: { type: Number, required: true },
  roomsAvailable: { type: Number, required: true },
  images: [String],
  hotelOwner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Hotel', HotelSchema);