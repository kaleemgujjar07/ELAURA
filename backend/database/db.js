require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');

// Fix for Windows / ISP DNS blocking MongoDB Atlas SRV records
try {
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (e) {
  // Ignore if unable to set custom DNS
}

exports.connectToDB = async () => {
  try {
    const mongoUri =
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/almuruj_lifestyle';
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB Database connected successfully ~ Al-Murūj Lifestyle');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
  }
};