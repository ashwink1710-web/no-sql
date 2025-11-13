const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Connect to MongoDB
 */
module.exports = function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/library_explorer';
  mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
};
