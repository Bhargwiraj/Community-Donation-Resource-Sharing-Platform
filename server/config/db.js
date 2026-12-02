const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/community_donation_platform';

  // Try connecting to the configured MongoDB first
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`);
    await seedIfEmpty();
    return conn;
  } catch (error) {
    console.warn(`⚠️  Could not connect to MongoDB at ${uri}: ${error.message}`);
    console.log('🔄 Attempting to start in-memory MongoDB (mongodb-memory-server)...');
  }

  // Fallback: use mongodb-memory-server for development
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create({
      instance: {
        launchTimeout: 30000
      }
    });
    const memUri = mongod.getUri();
    const conn = await mongoose.connect(memUri);
    console.log(`✅ In-Memory MongoDB Connected: ${memUri}`);
    console.log('   ⚠️  Data will NOT persist between restarts (in-memory mode)');
    console.log('   💡 For persistent data, install MongoDB locally or use MongoDB Atlas');
    await seedIfEmpty();
    return conn;
  } catch (memError) {
    console.error(`❌ In-memory MongoDB also failed: ${memError.message}`);
    console.log('\n📋 To fix this, do one of the following:');
    console.log('   1. Install MongoDB locally: https://www.mongodb.com/try/download/community');
    console.log('   2. OR use MongoDB Atlas (free): https://cloud.mongodb.com');
    console.log('      Update MONGODB_URI in server/.env with your Atlas connection string');
    console.log('      Example: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/community_donation_platform\n');
    throw memError;
  }
};

async function seedIfEmpty() {
  const User = require('../models/User');
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    console.log('📦 Database is empty. Populating with initial seed data...');
    const seedData = require('../seed');
    await seedData();
    console.log('✅ Seed data loaded successfully');
  } else {
    console.log(`📊 Database has ${userCount} existing users`);
  }
}

module.exports = connectDB;
