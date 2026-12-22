const Address = require("../models/Address");

const addresses = [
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
];

exports.seedAddress = async () => {
  try {
    await Address.deleteMany({});
    await Address.insertMany(addresses);
    console.log("Address seeded successfully for Elaura");
  } catch (error) {
    console.log(error);
  }
};
