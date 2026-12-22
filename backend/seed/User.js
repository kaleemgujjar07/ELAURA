const User = require('../models/User');

const users = [
  {
    _id: '65b8e564ea5ce114184ccb96',
    name: 'Elaura Admin',
    email: 'elaurabyelaf@gmail.com',
    password: '$2a$10$T7j.FRyk9djUI58S7.sZ.u0lALsKRXU3/qD1gjOUxlvL46peciKhC', // Password: Admin@123
    isVerified: true,
    isAdmin: true,
  },
  {
    _id: '65b8e564ea5ce114184ccb97',
    name: 'Elaura Store Manager',
    email: 'admin@elaura.pk',
    password: '$2a$10$T7j.FRyk9djUI58S7.sZ.u0lALsKRXU3/qD1gjOUxlvL46peciKhC', // Password: Admin@123
    isVerified: true,
    isAdmin: true,
  },
  {
    _id: '65c2526fdcd9253acfbaa731',
    name: 'Ayesha Khan',
    email: 'customer@elaura.pk',
    phoneNumber: '03336523166',
    password: '$2a$10$T7j.FRyk9djUI58S7.sZ.u0lALsKRXU3/qD1gjOUxlvL46peciKhC', // Password: Admin@123
    isVerified: true,
    isAdmin: false,
  },
];

exports.seedUser = async () => {
  try {
    await User.deleteMany({});
    await User.insertMany(users);
    console.log('Admin & Customer seeded successfully for Elaura');
  } catch (error) {
    console.log(error);
  }
};
