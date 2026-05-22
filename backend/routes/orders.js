const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Create order (checkout)
router.post('/create', async (req, res) => {
  try {
    const { userId, items, total, shippingAddress } = req.body;

    if (!userId || !items || !total) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const order = await Order.create({
      userId,
      items,
      total,
      shippingAddress,
      status: 'pending'
    });

    res.json({ 
      success: true, 
      message: 'Order placed successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all orders for user
router.get('/user/:userId', async (req, res) => {
  try {
    const userOrders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: userOrders });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get order by ID
router.get('/:orderId', async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update order status
router.post('/status/:orderId', async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findById(req.params.orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.status = status;
    await order.save();

    res.json({ success: true, message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
