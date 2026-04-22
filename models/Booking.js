const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['package', 'hotel', 'transport'], required: true },
  itemId: { type: mongoose.Schema.Types.ObjectId, required: true },
  itemDetails: Object, // snapshot of package/hotel/transport
  bookingDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'confirmed' },
  paymentStatus: { type: String, default: 'paid' } // simplified for college project
});

module.exports = mongoose.model('Booking', BookingSchema);