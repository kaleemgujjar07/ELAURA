const Brand = require('../models/Brand');
const Category = require('../models/Category');
const Product = require('../models/Product');

// Owner preference (Pakistan customers): use "Perfume", not French "Parfum".
// Rename existing catalogue entries once; idempotent on later starts.
const fix = (s) =>
  typeof s === 'string'
    ? s.replace(/Parfums/g, 'Perfumes').replace(/Parfum/g, 'Perfume')
    : s;

exports.syncNames = async () => {
  try {
    for (const Model of [Brand, Category]) {
      const docs = await Model.find({ name: /Parfum/ });
      for (const doc of docs) {
        doc.name = fix(doc.name);
        await doc.save();
      }
    }
    const products = await Product.find({
      $or: [{ title: /Parfum/ }, { description: /Parfum/ }],
    });
    for (const product of products) {
      product.title = fix(product.title);
      product.description = fix(product.description);
      await product.save();
    }
    if (products.length) console.log('Catalogue names synced to Perfume spelling');
    // Ensure jewellery/watches/men categories + brand exist for new products
    for (const name of ["Women's Jewellery", "Men's Accessories", 'Watches']) {
      if (!(await Category.findOne({ name }))) await Category.create({ name });
    }
    if (!(await Brand.findOne({ name: 'Elaura Jewellery' }))) {
      await Brand.create({ name: 'Elaura Jewellery' });
    }
  } catch (error) {
    console.log('Name sync error:', error.message);
  }
};
