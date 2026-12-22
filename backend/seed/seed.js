const mongoose = require("mongoose")
const {seedBrand}=require("./Brand")
const {seedCategory}=require("./Category")
const {seedProduct}=require("./Product")
const {seedUser}=require("./User")
const {connectToDB}=require("../database/db")

// WARNING: run this once, before launch, against a fresh database.
// Every seed step clears its collection first, so running it again on the
// live store would wipe real products, users and orders.
// Demo addresses/carts/wishlists/orders are intentionally not seeded.
const seedData=async()=>{
    try {
        await connectToDB()
        if (mongoose.connection.readyState !== 1) {
            console.log('Seed aborted: database is not connected.');
            return;
        }
        console.log('Seed [started] please wait..');
        await seedBrand()
        await seedCategory()
        await seedProduct()
        await seedUser()

        console.log('Seed completed..');
    } catch (error) {
        console.log(error);
    } finally {
        await mongoose.connection.close();
    }
}

seedData()
