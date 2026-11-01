const Product = require('../models/Product');

const products = [
  {
    _id: '65a7e45902e12c44f599444e',
    title: "AL-MURŪJ Unstitched Wash & Wear - Jet Black (4m)",
    description:
      "Crafted with signature AL-MURŪJ all-season Wash & Wear microfiber blend. Superior heavy fall, wrinkle-free finish, and breathable comfort. Includes original AL-MURŪJ brand tags, metallic crest buttons, and luxury presentation box.",
    price: 1500,
    discountPercentage: 0,
    stockQuantity: 50,
    brand: '65a7e20102e12c44f59943da',
    category: '65a7e24602e12c44f599442e',
    thumbnail: '/images/products/almuruj-black-wash-wear.jpg',
    images: [
      '/images/products/almuruj-black-wash-wear.jpg',
      '/images/products/almuruj-lifestyle-badge.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f599444f',
    title: "AL-MURŪJ Unstitched Wash & Wear - Navy Blue (4m)",
    description:
      "Signature deep Navy Blue shade with subtle elegant sheen. 100% color-guaranteed, soft tactile feel, and all-day crisp freshness without heavy ironing. Comes complete with woven AL-MURŪJ satin ribbon, signature collar buttons, and authentic tags.",
    price: 1500,
    discountPercentage: 0,
    stockQuantity: 45,
    brand: '65a7e20102e12c44f59943da',
    category: '65a7e24602e12c44f599442e',
    thumbnail: '/images/products/almuruj-navy-blue-wash-wear.jpg',
    images: [
      '/images/products/almuruj-navy-blue-wash-wear.jpg',
      '/images/products/almuruj-lifestyle-badge.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f5994450',
    title: "AL-MURŪJ Unstitched Wash & Wear - Raw Gold (4m)",
    description:
      "Distinctive earthy Raw Gold mustard hue. Crafted for men who appreciate refined Pakistani heritage styling. Easy-care, wrinkle-resistant weave with exceptional drape and lasting comfort. Includes original AL-MURŪJ buttons and branded tags.",
    price: 1500,
    discountPercentage: 0,
    stockQuantity: 35,
    brand: '65a7e20102e12c44f59943da',
    category: '65a7e24602e12c44f599442e',
    thumbnail: '/images/products/almuruj-raw-gold-wash-wear.jpg',
    images: [
      '/images/products/almuruj-raw-gold-wash-wear.jpg',
      '/images/products/almuruj-lifestyle-badge.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f5994451',
    title: "AL-MURŪJ Unstitched Wash & Wear - Pastel Zink (4m)",
    description:
      "Exclusive Pastel Zink (Teal / Marine Green) tone. Super-soft handfeel, breathable weave engineered for warm seasons. Retains color and sharp crease throughout the day. Includes official AL-MURŪJ packaging and metal buttons.",
    price: 1500,
    discountPercentage: 0,
    stockQuantity: 40,
    brand: '65a7e20102e12c44f59943da',
    category: '65a7e24602e12c44f599442e',
    thumbnail: '/images/products/almuruj-pastel-zink-wash-wear.jpg',
    images: [
      '/images/products/almuruj-pastel-zink-wash-wear.jpg',
      '/images/products/almuruj-lifestyle-badge.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f5994452',
    title: "AL-MURŪJ Royal Boski Unstitched Suit (4m)",
    description:
      "Signature Boski finish with graceful drape and luxurious flow. Smooth silk-blended weave for high-end ceremonial wear, jummah gatherings, and festive celebrations. Packed with AL-MURŪJ signature trims.",
    price: 1500,
    discountPercentage: 0,
    stockQuantity: 30,
    brand: '65a7e20102e12c44f59943da',
    category: '65a7e24602e12c44f599442c',
    thumbnail: '/images/products/almuruj-black-wash-wear.jpg',
    images: [
      '/images/products/almuruj-black-wash-wear.jpg',
      '/images/products/almuruj-navy-blue-wash-wear.jpg',
    ],
    isDeleted: false,
  },
  {
    _id: '65a7e45902e12c44f5994453',
    title: "AL-MURŪJ Egyptian Giza Cotton Unstitched (4m)",
    description:
      "100% pure long-staple combed cotton fabric. Cool, ultra-breathable, and crisp. Traditional suit fabric with pristine luster. Complete with AL-MURŪJ crest buttons.",
    price: 1500,
    discountPercentage: 0,
    stockQuantity: 25,
    brand: '65a7e20102e12c44f59943da',
    category: '65a7e24602e12c44f599442d',
    thumbnail: '/images/products/almuruj-pastel-zink-wash-wear.jpg',
    images: [
      '/images/products/almuruj-pastel-zink-wash-wear.jpg',
    ],
    isDeleted: false,
  },
];

exports.seedProduct = async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("Men's Unstitched Suit products seeded successfully for AL-MURŪJ LIFESTYLE");
  } catch (error) {
    console.log(error);
  }
};
