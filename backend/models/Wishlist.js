const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  productIds: [
    {
      type: String,
      required: true,
    }
  ]
}, {
  timestamps: true
});

module.exports = mongoose.model('Wishlist', wishlistSchema);
