const Cart = require("../models/Cart");

const cartItems = [
  {
    _id: "65c357fe2f21c40d167c276b",
    user: "65c2526fdcd9253acfbaa731",
    product: "65a7e45902e12c44f599444e",
    quantity: 1,
  },
  {
    _id: "65c3581d2f21c40d167c278f",
    user: "65c2526fdcd9253acfbaa731",
    product: "65a7e45902e12c44f5994451",
    quantity: 1,
  },
];

exports.seedCart = async () => {
  try {
    await Cart.deleteMany({});
    await Cart.insertMany(cartItems);
    console.log("Cart seeded successfully for Elaura");
  } catch (error) {
    console.log(error);
  }
};
