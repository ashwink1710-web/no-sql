const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * Transaction records borrow/return events
 */
const TransactionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  bookId: { type: Schema.Types.ObjectId, ref: 'Book', required: true, index: true },
  type: { type: String, enum: ['BORROW','RETURN'], required: true },
  date: { type: Date, default: Date.now },
  dueDate: Date,
  returned: { type: Boolean, default: false },
  paymentId: { type: Schema.Types.ObjectId, ref: 'Payment' },
  paymentStatus: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
  borrowalFee: { type: Number, default: 199 }, // In rupees
  status: { type: String, enum: ['active', 'completed', 'overdue'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);
