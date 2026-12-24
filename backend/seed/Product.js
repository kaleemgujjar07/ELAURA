const Product = require('../models/Product');

const products = [
  {
    _id: '65a7e45902e12c44f599444e',
    title: 'Elaura Noir Quilted Leather Tote Bag',
    description:
      'Structured everyday luxury tote crafted from supple quilted vegan leather with champagne-gold chain hardware, spacious zipped compartments, and satin dust bag.',
    price: 4850,
    discountPercentage: 10,
    stockQuantity: 35,
    brand: '65a7e20102e12c44f59943db',
    category: '65a7e24602e12c44f599442c',
    thumbnail: '/images/products/elaura-tote-noir.jpg',
    images: [
      '/images/products/elaura-tote-noir.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f599444f',
    title: 'Elaura Blush Rose Crossbody Bag',
    description:
      'Chic soft-blush crossbody handbag featuring a sleek gold turn-lock clasp, adjustable shoulder strap, and organized interior pockets for effortless day-to-evening wear.',
    price: 3950,
    discountPercentage: 5,
    stockQuantity: 40,
    brand: '65a7e20102e12c44f59943db',
    category: '65a7e24602e12c44f599442d',
    thumbnail: '/images/products/elaura-crossbody-blush.jpg',
    images: [
      '/images/products/elaura-crossbody-blush.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f5994450',
    title: 'Elaura Champagne Pearl Evening Clutch',
    description:
      'Refined champagne satin evening clutch accented with a delicate pearl-and-gold clasp and detachable chain strap. Ideal for weddings, festive dinners, and formal events.',
    price: 3450,
    discountPercentage: 0,
    stockQuantity: 28,
    brand: '65a7e20102e12c44f59943da',
    category: '65a7e24602e12c44f599442e',
    thumbnail: '/images/products/elaura-clutch-champagne.jpg',
    images: [
      '/images/products/elaura-clutch-champagne.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f5994451',
    title: 'Elaura Rose Oud Eau de Perfume (100ml)',
    description:
      'Long-lasting signature women’s fragrance blending Damask rose, warm saffron, and silky white oud over creamy vanilla musk. Presented in a luxury crystal bottle.',
    price: 4200,
    discountPercentage: 10,
    stockQuantity: 50,
    brand: '65a7e20102e12c44f59943dc',
    category: '65a7e24602e12c44f5994430',
    thumbnail: '/images/products/elaura-perfume-rose-oud.jpg',
    images: [
      '/images/products/elaura-perfume-rose-oud.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f5994452',
    title: 'Elaura Velvet Jasmine Eau de Perfume (100ml)',
    description:
      'Radiant floral Eau de Perfume crafted with night-blooming jasmine, crisp bergamot, peony petals, and soft sandalwood for an unforgettable feminine trail.',
    price: 3800,
    discountPercentage: 5,
    stockQuantity: 45,
    brand: '65a7e20102e12c44f59943dc',
    category: '65a7e24602e12c44f599442f',
    thumbnail: '/images/products/elaura-perfume-velvet-jasmine.jpg',
    images: [
      '/images/products/elaura-perfume-velvet-jasmine.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f5994453',
    title: 'Elaura Amber Noir Eau de Perfume (100ml)',
    description:
      'Sensual evening scent combining roasted vanilla bean, golden amber, dark plum, and velvety cashmere woods. High-concentration EDP with 10+ hours longevity.',
    price: 4500,
    discountPercentage: 0,
    stockQuantity: 30,
    brand: '65a7e20102e12c44f59943da',
    category: '65a7e24602e12c44f599442f',
    thumbnail: '/images/products/elaura-perfume-amber-noir.jpg',
    images: [
      '/images/products/elaura-perfume-amber-noir.jpg',
    ],
    isDeleted: false,
  },
];

exports.seedProduct = async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("Women's Bags & Perfumes seeded successfully for Elaura");
  } catch (error) {
    console.log(error);
  }
};
