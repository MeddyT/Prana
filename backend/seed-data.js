require('dotenv').config();
const { db } = require('./config/firebase');

async function seedData() {
  try {
    console.log('🌱 Seeding sample data...\n');

    // Add sample classes
    await db.collection('classes').doc('yoga-morning').set({
      name: 'Morning Yoga Flow',
      instructor: 'Sarah Johnson',
      startTime: new Date('2025-03-01T09:00:00'),
      duration: 60,
      capacity: 20,
      spotsAvailable: 15,
      level: 'All Levels'
    });

    await db.collection('classes').doc('pilates-evening').set({
      name: 'Evening Pilates',
      instructor: 'Mike Chen',
      startTime: new Date('2025-03-01T18:00:00'),
      duration: 45,
      capacity: 15,
      spotsAvailable: 10,
      level: 'Intermediate'
    });

    console.log('✅ Added sample classes');

    // Add sample menu items
    await db.collection('menu').doc('green-smoothie').set({
      name: 'Green Power Smoothie',
      description: 'Spinach, banana, almond milk, protein',
      price: 8.99,
      category: 'Smoothies',
      available: true
    });

    await db.collection('menu').doc('berry-blast').set({
      name: 'Berry Blast',
      description: 'Mixed berries, greek yogurt, honey',
      price: 7.99,
      category: 'Smoothies',
      available: true
    });

    await db.collection('menu').doc('yoga-mat').set({
      name: 'Premium Yoga Mat',
      description: 'Eco-friendly, non-slip yoga mat',
      price: 49.99,
      category: 'Retail',
      available: true
    });

    console.log('✅ Added sample menu items\n');
    console.log('🎉 Sample data seeded successfully!\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
}

seedData();