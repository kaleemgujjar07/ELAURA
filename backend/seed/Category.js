const Category = require('../models/Category');

const categories = [
  { _id: '65a7e24602e12c44f599442c', name: 'Handbags & Totes' },
  { _id: '65a7e24602e12c44f599442d', name: 'Crossbody & Shoulder Bags' },
  { _id: '65a7e24602e12c44f599442e', name: 'Clutches & Evening Bags' },
  { _id: '65a7e24602e12c44f599442f', name: "Women's Eau de Perfume" },
  { _id: '65a7e24602e12c44f5994430', name: 'Floral & Oud Perfumes' },
];

exports.seedCategory = async () => {
  try {
    await Category.deleteMany({});
    await Category.insertMany(categories);
    console.log("Categories seeded successfully for Elaura Women's Bags & Perfumes");
  } catch (error) {
    console.log(error);
  }
};
