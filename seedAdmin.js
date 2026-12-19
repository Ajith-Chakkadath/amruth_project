import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from './admin/models/Admin.model.js';
import connectDB from './config/db.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL;

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      console.log('⚠️ Admin already exists');
      process.exit();
    }

    // ✅ DO NOT HASH HERE — let model handle it
    const admin = new Admin({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD, // plain
      role: 'admin',
      isActive: true,
    });

    await admin.save();

    console.log('✅ Admin created successfully');
    console.log('📧 Email:', admin.email);

    process.exit();
  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
    process.exit(1);
  }
};

seedAdmin();
