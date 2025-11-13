const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * User schema
 * role: 'user' | 'admin'
 */
const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['user','admin'], default: 'user' },
  borrowedBooks: [{ type: Schema.Types.ObjectId, ref: 'Book' }],
  adminBalance: { type: Number, default: 0, min: 0 }, // For admins: total earnings
  userBalance: { type: Number, default: 1000, min: 0 }, // For users: ₹1000 credit for borrowing
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
