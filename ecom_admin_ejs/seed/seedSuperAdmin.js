require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Role = require('../app/models/Role');
const Admin = require('../app/models/admin');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB. Seeding...');

  let superAdminRole = await Role.findOne({ name: 'Super Admin' });
  if (!superAdminRole) {
    superAdminRole = await Role.create({ name: 'Super Admin' });
    console.log('Created role: Super Admin');
  }

  let userRole = await Role.findOne({ name: 'User' });
  if (!userRole) {
    userRole = await Role.create({ name: 'User' });
    console.log('Created role: User');
  }

  const existingAdmin = await Admin.findOne({ email: 'superadmin@example.com' });
  if (existingAdmin) {
    console.log('Super Admin already exists. Nothing to do.');
  } else {
    const defaultPassword = 'SuperAdmin@123';
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    await Admin.create({
      name: 'Super Admin',
      email: 'superadmin@example.com',
      password: hashedPassword,
      role: superAdminRole._id
    });

    console.log('----------------------------------------');
    console.log('Super Admin created successfully!');
    console.log('Email:    superadmin@example.com');
    console.log('Password: ' + defaultPassword);
    console.log('Please log in and change this password.');
    console.log('----------------------------------------');
  }

  await mongoose.connection.close();
  process.exit(0);
}

seed().catch((err) => {
  console.log('Seeding failed:', err.message);
  process.exit(1);
});
