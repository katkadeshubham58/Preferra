const express = require('express');
const router = express.Router();
const Wishlist = require('../models/Wishlist');

// Add to wishlist
router.post('/add', async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    let wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      wishlist = new Wishlist({ userId, productIds: [] });
    }

    if (!wishlist.productIds.includes(productId.toString())) {
      wishlist.productIds.push(productId.toString());
      await wishlist.save();
    }

    res.json({ success: true, message: 'Added to wishlist', wishlist: wishlist.productIds });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get wishlist
router.get('/:userId', async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.params.userId });
    res.json({ success: true, data: wishlist ? wishlist.productIds : [] });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove from wishlist
router.post('/remove', async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const wishlist = await Wishlist.findOne({ userId });
    if (!wishlist) {
      return res.status(400).json({ error: 'Wishlist not found' });
    }

    wishlist.productIds = wishlist.productIds.filter(id => id !== productId.toString());
    await wishlist.save();

    res.json({ success: true, message: 'Removed from wishlist', wishlist: wishlist.productIds });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
