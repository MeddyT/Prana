require('dotenv').config();
const { db } = require('./config/firebase');

async function testConnection() {
  try {
    console.log('🔥 Testing Firebase connection...\n');
    
    // Write test data
    const docRef = await db.collection('test').add({
      message: 'Hello from Prana backend!',
      timestamp: new Date()
    });
    
    console.log('✅ Successfully wrote to Firestore!');
    console.log('   Document ID:', docRef.id);
    
    // Read it back
    const doc = await db.collection('test').doc(docRef.id).get();
    console.log('\n✅ Successfully read from Firestore!');
    console.log('   Data:', doc.data());
    
    console.log('\n🎉 Firebase is working correctly!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Firebase error:', error.message);
    process.exit(1);
  }
}

testConnection();