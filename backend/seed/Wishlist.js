const Wishlist = require("../models/Wishlist");

const wishlistItem = [
  {
    _id: "65c2441232078478e340ab60",
    user: "65c2526fdcd9253acfbaa731",
    product: "65a7e45902e12c44f599444e",
    createdAt: "2026-12-21T10:00:00.000Z",
    updatedAt: "2026-12-21T10:00:00.000Z",
    note: "Love the quilted leather finish and gold chain strap!",
  },
  {
    _id: "65c2441332078478e340ab64",
    user: "65c2526fdcd9253acfbaa731",
    product: "65a7e45902e12c44f5994451",
    createdAt: "2026-12-21T10:00:00.000Z",
    updatedAt: "2026-12-21T10:00:00.000Z",
    note: "Signature Rose Oud scent for upcoming festive events.",
  },
];

exports.seedWishlist = async () => {
  try {
    await Wishlist.deleteMany({});
    await Wishlist.insertMany(wishlistItem);
    console.log("Wishlist seeded successfully for Elaura");
  } catch (error) {
    console.log(error);
  }
};
