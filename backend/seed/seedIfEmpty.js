const mongoose = require("mongoose");
const Brand = require("../models/Brand");
const Category = require("../models/Category");
const Product = require("../models/Product");
const User = require("../models/User");
const { seedBrand } = require("./Brand");
const { seedCategory } = require("./Category");
const { seedProduct } = require("./Product");
const { seedUser } = require("./User");

// Free Render has no shell / one-off jobs, so `npm run seed` cannot be run
// there. Instead the backend seeds itself on startup, but ONLY when the
// database is completely empty. If anything already exists it does nothing,
// so restarts and redeploys can never wipe real products, users or orders.
exports.seedIfEmpty = async () => {
  try {
    if (mongoose.connection.readyState !== 1) {
      console.log("Seed-if-empty skipped: database is not connected.");
      return false;
    }

    const [brands, categories, products, users] = await Promise.all([
      Brand.countDocuments({}),
      Category.countDocuments({}),
      Product.countDocuments({}),
      User.countDocuments({}),
    ]);

    if (brands + categories + products + users > 0) {
      console.log("Seed-if-empty skipped: database already has data.");
      return false;
    }

    // Seed nothing until the admin password is set. Otherwise the products
    // would be created without an admin, and the now non-empty database
    // would block seeding on the next start.
    if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 10) {
      console.log(
        "Seed-if-empty skipped: set ADMIN_PASSWORD (at least 10 characters) in the environment, then restart."
      );
      return false;
    }

    console.log("Empty database found — seeding Elaura brands, categories, products and admin..");
    await seedBrand();
    await seedCategory();
    await seedProduct();
    await seedUser();
    console.log("Seed-if-empty completed.");
    return true;
  } catch (error) {
    console.log("Seed-if-empty error:", error);
    return false;
  }
};
