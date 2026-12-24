const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Keep the admin account in sync with ADMIN_EMAIL / ADMIN_PASSWORD from the
// environment (Render). This is the owner's recovery path: to reset the
// admin password, change ADMIN_PASSWORD in Render and redeploy — on startup
// the stored hash is updated to match. No other users are touched.
exports.syncAdmin = async () => {
  try {
    const email = (process.env.ADMIN_EMAIL || 'elaurabyelaf@gmail.com').toLowerCase();
    const password = (process.env.ADMIN_PASSWORD || '').trim();
    if (!password || password.length < 10) return;

    const admin = await User.findOne({ email });
    if (!admin) {
      await User.create({
        name: 'Elaura Admin',
        email,
        password: await bcrypt.hash(password, 10),
        isVerified: true,
        isAdmin: true,
      });
      console.log('Admin account created from environment');
      return;
    }

    const matches = await bcrypt.compare(password, admin.password);
    if (!matches || !admin.isAdmin || !admin.isVerified) {
      admin.password = await bcrypt.hash(password, 10);
      admin.isAdmin = true;
      admin.isVerified = true;
      await admin.save();
      console.log('Admin account synced from environment');
    }
  } catch (error) {
    console.log('Admin sync error:', error.message);
  }
};
