const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * Book schema
 * - authors stored as strings for simplicity
 */
const BookSchema = new Schema({
  title: { type: String, required: true, index: true },
  authors: [{ type: String, required: true }],
  isbn: { type: String, index: true },
  genres: [String],
  publicationDate: Date,
  description: String,
  coverUrl: String,
  copiesTotal: { type: Number, default: 1 },
  copiesAvailable: { type: Number, default: 1 },
  metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });

BookSchema.index({ title: 'text', authors: 'text', genres: 'text', isbn: 'text' });

module.exports = mongoose.model('Book', BookSchema);
