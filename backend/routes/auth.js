const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Sign Up
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();
    const trimmedName = name?.trim();

    if (!trimmedName || !normalizedEmail || !password) {
      return res.status(400).json({ error: 'All fields required' });
    }

    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const sessionId = Math.random().toString(36).substr(2, 9);

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password,
      sessionToken: sessionId
    });

    res.json({
      success: true,
      message: 'Account created successfully',
      sessionId,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Sign In
router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const user = await User.findOne({ email: normalizedEmail });

    if (user && (await user.matchPassword(password))) {
      const sessionId = Math.random().toString(36).substr(2, 9);
      user.sessionToken = sessionId;
      await user.save();

      res.json({
        success: true,
        message: 'Login successful',
        sessionId,
        user: { id: user._id, name: user.name, email: user.email }
      });
    } else {
      res.status(401).json({ error: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Verify Session
router.get('/verify/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;

    const user = await User.findOne({ sessionToken: sessionId });

    if (!user) {
      return res.status(401).json({ error: 'Invalid session' });
    }

    res.json({
      valid: true,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Logout
router.post('/logout', async (req, res) => {
  try {
    const { sessionId } = req.body;

    const user = await User.findOne({ sessionToken: sessionId });
    if (user) {
      user.sessionToken = null;
      await user.save();
    }

    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
