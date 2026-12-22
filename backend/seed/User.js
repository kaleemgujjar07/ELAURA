const bcrypt = require('bcryptjs');
const User = require('../models/User');

// The admin password is never stored in Git. Set ADMIN_PASSWORD in the
// environment (Render / local .env) before running the seed, then log in
// with ADMIN_EMAIL (defaults to the Elaura Gmail) and that password.
exports.seedUser = async () => {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || adminPassword.length < 10) {
    console.log(
      'Seed user skipped: set ADMIN_PASSWORD (at least 10 characters) in the environment first.'
    );
    return;
  }

  try {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await User.deleteMany({});
    await User.create({
      _id: '65b8e564ea5ce114184ccb96',
      name: 'Elaura Admin',
      email: process.env.ADMIN_EMAIL || 'elaurabyelaf@gmail.com',
      password: hashedPassword,
      isVerified: true,
      isAdmin: true,
    });
    console.log('Elaura admin seeded successfully');
  } catch (error) {
    console.log(error);
  }
};
