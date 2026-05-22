const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

// Add to cart
router.post('/add', async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || !quantity) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingItem = cart.items.find(item => item.productId === productId.toString());
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId: productId.toString(), quantity });
    }

    await cart.save();
    res.json({ success: true, message: 'Added to cart', cart: cart.items });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get cart
router.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json({ success: true, data: cart ? cart.items : [] });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove from cart
router.post('/remove', async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(400).json({ error: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item.productId !== productId.toString());
    await cart.save();

    res.json({ success: true, message: 'Removed from cart', cart: cart.items });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update quantity
router.post('/update', async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(400).json({ error: 'Cart not found' });
    }

    const item = cart.items.find(i => i.productId === productId.toString());
    if (item) {
      item.quantity = quantity;
      await cart.save();
    }

    res.json({ success: true, message: 'Updated cart', cart: cart.items });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Clear cart
router.post('/clear/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    res.json({ success: true, message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
