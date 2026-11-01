const User = require('../models/User');

const users = [
  {
    _id: '65b8e564ea5ce114184ccb96',
    name: 'AL-MURŪJ Admin',
    email: 'admin@almuruj.pk',
    password: '$2a$10$T7j.FRyk9djUI58S7.sZ.u0lALsKRXU3/qD1gjOUxlvL46peciKhC', // Password: Admin@123
    isVerified: true,
    isAdmin: true,
  },
  {
    _id: '65b8e564ea5ce114184ccb97',
    name: 'AL-MURŪJ Owner',
    email: 'almuruj.fabrics@gmail.com',
    password: '$2a$10$T7j.FRyk9djUI58S7.sZ.u0lALsKRXU3/qD1gjOUxlvL46peciKhC', // Password: Admin@123
    isVerified: true,
    isAdmin: true,
  },
  {
    _id: '65c2526fdcd9253acfbaa731',
    name: 'Kaleem Gujjar',
    email: 'customer@almuruj.pk',
    phoneNumber: '03221122874',
    password: '$2a$10$T7j.FRyk9djUI58S7.sZ.u0lALsKRXU3/qD1gjOUxlvL46peciKhC', // Password: Admin@123
    isVerified: true,
    isAdmin: false,
  },
];

exports.seedUser = async () => {
  try {
    await User.deleteMany({});
    await User.insertMany(users);
    console.log('Admin & Customer seeded successfully for AL-MURUJ');
  } catch (error) {
    console.log(error);
  }
};
