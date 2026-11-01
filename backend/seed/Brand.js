const Brand = require('../models/Brand');

const brands = [
  { _id: '65a7e20102e12c44f59943da', name: 'AL-MURŪJ Signature' },
  { _id: '65a7e20102e12c44f59943db', name: 'AL-MURŪJ Classic Fabrics' },
  { _id: '65a7e20102e12c44f59943dc', name: 'AL-MURŪJ Royal Weaves' },
];

exports.seedBrand = async () => {
  try {
    await Brand.deleteMany({});
    await Brand.insertMany(brands);
    console.log("Brands seeded successfully for AL-MURUJ Men's Unstitched Suits");
  } catch (error) {
    console.log(error);
  }
};
