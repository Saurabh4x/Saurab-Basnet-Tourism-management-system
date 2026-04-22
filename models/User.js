const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['traveler', 'agency', 'hotel', 'admin'],
    default: 'traveler'
  },
  isApproved: { type: Boolean, default: false }, // for agency/hotel
  phone: String,
  address: String,
  createdAt: { type: Date, default: Date.now }
});

// CORRECTED: Modern async middleware (no next parameter)
UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);