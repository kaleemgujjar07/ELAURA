const Order = require("../models/Order");

const orders = [
  {
    _id: "65c2658db53f820728d0745a",
    user: "65c2526fdcd9253acfbaa731",
    item: [
      {
        user: "65c2526fdcd9253acfbaa731",
        product: {
          _id: "65a7e45902e12c44f599444e",
          title: "Elaura Noir Quilted Leather Tote Bag",
          description:
            "Structured everyday luxury tote crafted from supple quilted vegan leather with champagne-gold chain hardware.",
          price: 4850,
          discountPercentage: 10,
          stockQuantity: 35,
          brand: { _id: "65a7e20102e12c44f59943db", name: "Elaura Atelier (Bags)" },
          category: "65a7e24602e12c44f599442c",
          thumbnail: "/images/products/elaura-tote-noir.jpg",
          images: ["/images/products/elaura-tote-noir.jpg"],
          isDeleted: false,
        },
        quantity: 1,
        _id: "65c26581b53f820728d07456",
      },
    ],
    address: [
      {
        _id: "65c26398e1e1a2106ac8fbd5",
        user: "65c2526fdcd9253acfbaa731",
        street: "House 14, Block C, Gulberg III",
        city: "Lahore",
        state: "Punjab",
        phoneNumber: "03336523166",
        postalCode: "54660",
        country: "Pakistan",
        type: "Home",
        __v: 0,
      },
    ],
    status: "Pending",
    paymentMode: "COD",
    total: 4850,
    createdAt: "2026-12-21T10:00:00.000Z",
  },
];

exports.seedOrder = async () => {
  try {
    await Order.deleteMany({});
    await Order.insertMany(orders);
    console.log("Order seeded successfully for Elaura");
  } catch (error) {
    console.log(error);
  }
};
