const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get menu items
router.get('/menu', async (req, res) => {
  try {
    const menuSnapshot = await db.collection('menu').get();
    const menu = menuSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    res.json(menu);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create order
router.post('/create', async (req, res) => {
  try {
    const { userId, items, total } = req.body;
    
    if (!userId || !items || !total) {
      return res.status(400).json({ 
        error: 'userId, items, and total are required' 
      });
    }
    
    const order = await db.collection('orders').add({
      userId,
      items,
      total,
      status: 'pending',
      createdAt: new Date()
    });
    
    res.json({ 
      success: true, 
      orderId: order.id,
      message: 'Order created successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's orders
router.get('/myorders/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const ordersSnapshot = await db.collection('orders')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .get();
    
    const orders = ordersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;