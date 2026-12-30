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
    // Owner removed Cash on Delivery (2026-12-30): clean product descriptions
    const codProducts = await Product.find({ description: /Cash on Delivery/i });
    for (const product of codProducts) {
      product.description = product.description
        .replace(/Cash on Delivery available across Pakistan\.?/gi, 'Payment via Easypaisa or Allied Bank transfer.')
        .replace(/Cash on Delivery available\.?/gi, 'Payment via Easypaisa or Allied Bank transfer.')
        .replace(/Cash on Delivery/gi, 'Easypaisa / Allied Bank payment');
      await product.save();
    }
    if (codProducts.length) console.log('Removed COD text from products:', codProducts.length);
    // Remove seeded demo products not supplied by the owner (2026-12-24)
    const demo = await Product.deleteMany({ title: { $in: [
      'Elaura Noir Quilted Leather Tote Bag','Elaura Blush Rose Crossbody Bag',
      'Elaura Champagne Pearl Evening Clutch','Elaura Rose Oud Eau de Perfume (100ml)',
      'Elaura Velvet Jasmine Eau de Perfume (100ml)','Elaura Amber Noir Eau de Perfume (100ml)',
      'Elaura Rose Oud Eau de Parfum (100ml)','Elaura Velvet Jasmine Eau de Parfum (100ml)',
      'Elaura Amber Noir Eau de Parfum (100ml)'] } });
    if (demo.deletedCount) console.log('Removed demo products:', demo.deletedCount);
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
