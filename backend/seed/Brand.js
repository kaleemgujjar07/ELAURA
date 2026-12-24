const Brand = require('../models/Brand');

const brands = [
  { _id: '65a7e20102e12c44f59943da', name: 'Elaura Signature' },
  { _id: '65a7e20102e12c44f59943db', name: 'Elaura Atelier (Bags)' },
  { _id: '65a7e20102e12c44f59943dc', name: 'Elaura Perfumes' },
];

exports.seedBrand = async () => {
  try {
    await Brand.deleteMany({});
    await Brand.insertMany(brands);
    console.log("Brands seeded successfully for Elaura Women's Bags & Perfumes");
  } catch (error) {
    console.log(error);
  }
};
