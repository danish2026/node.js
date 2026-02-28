/**
 * Seed a test user so you can log in with:
 *   email: test@example.com
 *   password: password123
 *
 * From the node folder run: npm run seed  (or node src/scripts/seed-user.js)
 * Then log in with the credentials above.
 */
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/user.model');

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('MONGODB_URI is not set in .env');
  process.exit(1);
}

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const email = 'test@example.com'.toLowerCase().trim();
    const existing = await User.findOne({ email });
    if (existing) {
      console.log('Test user already exists:', email);
      await mongoose.disconnect();
      process.exit(0);
      return;
    }

    const hashedPassword = await bcrypt.hash('password123', 10);
    await User.create({
      username: 'testuser',
      name: 'Test User',
      email,
      password: hashedPassword,
    });
    console.log('Test user created: test@example.com / password123');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
