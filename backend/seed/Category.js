const Category = require('../models/Category');

const categories = [
  { _id: '65a7e24602e12c44f599442c', name: 'Royal Boski' },
  { _id: '65a7e24602e12c44f599442d', name: 'Egyptian Giza Cotton' },
  { _id: '65a7e24602e12c44f599442e', name: 'Executive Wash & Wear' },
  { _id: '65a7e24602e12c44f599442f', name: 'Heritage Karandi' },
  { _id: '65a7e24602e12c44f5994430', name: 'Pure White Latha' },
];

exports.seedCategory = async () => {
  try {
    await Category.deleteMany({});
    await Category.insertMany(categories);
    console.log("Categories seeded successfully for AL-MURUJ Men's Unstitched Suits");
  } catch (error) {
    console.log(error);
  }
};
