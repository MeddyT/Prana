const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get user profile
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const userDoc = await db.collection('users').doc(userId).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ 
      id: userDoc.id, 
      ...userDoc.data() 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create or update user
router.post('/', async (req, res) => {
  try {
    const { userId, name, email, phone } = req.body;
    
    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }
    
    await db.collection('users').doc(userId).set({
      name,
      email,
      phone,
      createdAt: new Date()
    }, { merge: true });
    
    res.json({ 
      success: true,
      message: 'User profile updated'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;