const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Item = require('./models/Item');
const DonationRequest = require('./models/DonationRequest');

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Item.deleteMany({});
    await DonationRequest.deleteMany({});
    console.log('Cleared existing data');

    // Create admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@donation.com',
      phone: '9999999999',
      password: 'admin123',
      role: 'admin',
      address: '1 Admin Street',
      city: 'Mumbai'
    });

    // Create donors
    const donor1 = await User.create({
      name: 'Rahul Sharma',
      email: 'rahul@test.com',
      phone: '9876543210',
      password: 'password123',
      role: 'donor',
      address: '45 MG Road',
      city: 'Delhi'
    });

    const donor2 = await User.create({
      name: 'Priya Patel',
      email: 'priya@test.com',
      phone: '9876543211',
      password: 'password123',
      role: 'donor',
      address: '12 Park Street',
      city: 'Mumbai'
    });

    const donor3 = await User.create({
      name: 'Amit Kumar',
      email: 'amit@test.com',
      phone: '9876543212',
      password: 'password123',
      role: 'donor',
      address: '78 Lake Road',
      city: 'Bangalore'
    });

    // Create receivers
    const receiver1 = await User.create({
      name: 'Sneha Verma',
      email: 'sneha@test.com',
      phone: '9876543213',
      password: 'password123',
      role: 'receiver',
      address: '23 Station Road',
      city: 'Delhi'
    });

    const receiver2 = await User.create({
      name: 'Ravi Singh',
      email: 'ravi@test.com',
      phone: '9876543214',
      password: 'password123',
      role: 'receiver',
      address: '56 Hill View',
      city: 'Mumbai'
    });

    const receiver3 = await User.create({
      name: 'Meera Das',
      email: 'meera@test.com',
      phone: '9876543215',
      password: 'password123',
      role: 'receiver',
      address: '34 Garden Lane',
      city: 'Bangalore'
    });

    console.log('Users created successfully');

    // Create items across categories
    const items = await Item.insertMany([
      { title: 'JavaScript: The Good Parts', description: 'Classic JS book by Douglas Crockford. In great condition, barely used.', category: 'Books', condition: 'Like New', location: '45 MG Road, Delhi', city: 'Delhi', donor: donor1._id, status: 'Available' },
      { title: 'Winter Jacket - Size L', description: 'Warm winter jacket, navy blue, barely worn. Perfect for cold weather.', category: 'Clothes', condition: 'Good', location: '45 MG Road, Delhi', city: 'Delhi', donor: donor1._id, status: 'Available' },
      { title: 'School Stationery Set', description: 'Complete stationery set including pens, pencils, erasers, sharpeners, and notebooks.', category: 'Stationery', condition: 'New', location: '45 MG Road, Delhi', city: 'Delhi', donor: donor1._id, status: 'Available' },
      { title: 'Samsung Microwave Oven (20L)', description: 'Working perfectly, clean interior, glass turntable included. We upgraded to a bigger one.', category: 'Household', condition: 'Good', location: '12 Park Street, Mumbai', city: 'Mumbai', donor: donor2._id, status: 'Available' },
      { title: 'HP Laptop Bag', description: 'Original HP laptop bag, fits up to 15.6 inch laptops. Has multiple compartments.', category: 'Electronics', condition: 'Like New', location: '12 Park Street, Mumbai', city: 'Mumbai', donor: donor2._id, status: 'Available' },
      { title: 'LEGO Building Blocks Set', description: 'Large LEGO building blocks set with 500+ pieces. Great for kids aged 6-12.', category: 'Toys', condition: 'Good', location: '12 Park Street, Mumbai', city: 'Mumbai', donor: donor2._id, status: 'Available' },
      { title: 'React Design Patterns Book', description: 'React Design Patterns and Best Practices book. Excellent condition with clean pages.', category: 'Books', condition: 'Like New', location: '78 Lake Road, Bangalore', city: 'Bangalore', donor: donor3._id, status: 'Available' },
      { title: 'Cotton Formal Shirts (Pack of 3)', description: 'Three cotton formal shirts, size M. Lightly worn, washed and pressed, great shape.', category: 'Clothes', condition: 'Good', location: '78 Lake Road, Bangalore', city: 'Bangalore', donor: donor3._id, status: 'Available' },
      { title: 'Drawing Kit for Students', description: 'Professional drawing kit with colored pencils, watercolors, sketch pads, and brushes.', category: 'Stationery', condition: 'New', location: '78 Lake Road, Bangalore', city: 'Bangalore', donor: donor3._id, status: 'Available' },
      { title: '4-Seater Dining Table', description: 'Sturdy 4-seater wooden dining table with chairs. Good condition, minor finish wear.', category: 'Household', condition: 'Usable', location: '45 MG Road, Delhi', city: 'Delhi', donor: donor1._id, status: 'Available' },
      { title: 'JBL Portable Bluetooth Speaker', description: 'JBL Go portable Bluetooth speaker. Battery lasts 5 hours. Crisp sound quality.', category: 'Electronics', condition: 'Good', location: '12 Park Street, Mumbai', city: 'Mumbai', donor: donor2._id, status: 'Available' },
      { title: 'Board Games Collection', description: 'Collection of 4 classic board games: Monopoly, Scrabble, Chess, and Ludo.', category: 'Toys', condition: 'Good', location: '78 Lake Road, Bangalore', city: 'Bangalore', donor: donor3._id, status: 'Available' },
      { title: 'Automate the Boring Stuff with Python', description: 'Practical programming guide for beginners. Excellent condition without markings.', category: 'Books', condition: 'Good', location: '12 Park Street, Mumbai', city: 'Mumbai', donor: donor2._id, status: 'Available' },
      { title: 'Electric Kettle (1.5L)', description: 'Stainless steel 1.5L electric kettle with automatic shutoff. Fast boiling.', category: 'Household', condition: 'Good', location: '78 Lake Road, Bangalore', city: 'Bangalore', donor: donor3._id, status: 'Available' },
      { title: 'Logitech USB Keyboard & Mouse', description: 'Wired USB keyboard and optical mouse combo. Perfect working condition.', category: 'Electronics', condition: 'Like New', location: '45 MG Road, Delhi', city: 'Delhi', donor: donor1._id, status: 'Available' }
    ]);

    console.log(`Created ${items.length} items`);
    console.log('\n=== SEED DATA READY ===\nTest Accounts:\nAdmin: admin@donation.com / admin123\nDonor 1: rahul@test.com / password123\nDonor 2: priya@test.com / password123\nDonor 3: amit@test.com / password123\nReceiver 1: sneha@test.com / password123\nReceiver 2: ravi@test.com / password123\nReceiver 3: meera@test.com / password123\n');
  } catch (error) {
    console.error('Seed error:', error);
    throw error;
  }
};

if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
      console.log('Connected to MongoDB');
      await seedData();
      process.exit(0);
    })
    .catch((err) => {
      console.error('Failed to connect:', err);
      process.exit(1);
    });
}

module.exports = seedData;
