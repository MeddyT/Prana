const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get all classes
router.get('/', async (req, res) => {
  try {
    const classesSnapshot = await db.collection('classes').get();
    const classes = classesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    res.json(classes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get class schedule
router.get('/schedule', async (req, res) => {
  try {
    const classesSnapshot = await db.collection('classes')
      .orderBy('startTime')
      .get();
    
    const schedule = classesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Book a class
router.post('/book', async (req, res) => {
  try {
    const { userId, classId } = req.body;
    
    if (!userId || !classId) {
      return res.status(400).json({ error: 'userId and classId are required' });
    }
    
    // Create booking
    const booking = await db.collection('bookings').add({
      userId,
      classId,
      status: 'confirmed',
      bookedAt: new Date()
    });
    
    res.json({ 
      success: true, 
      bookingId: booking.id,
      message: 'Class booked successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's bookings
router.get('/mybookings/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const bookingsSnapshot = await db.collection('bookings')
      .where('userId', '==', userId)
      .orderBy('bookedAt', 'desc')
      .get();
    
    const bookings = bookingsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;