const Review = require("../models/Review");

exports.seedReview = async () => {
  try {
    await Review.deleteMany({});
    console.log("All old/fake reviews wiped out cleanly!");
  } catch (error) {
    console.log(error);
  }
};
