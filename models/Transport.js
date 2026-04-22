const mongoose = require('mongoose');

const TransportSchema = new mongoose.Schema({
  type: { type: String, required: true }, // Bus, Flight, etc.
  from: String,
  to: String,
  date: Date,
  price: { type: Number, required: true },
  seatsAvailable: { type: Number, required: true },
  agency: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

module.exports = mongoose.model('Transport', TransportSchema);