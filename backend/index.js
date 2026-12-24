require("dotenv").config()
const express=require('express')
const cors=require('cors')
const morgan=require("morgan")
const cookieParser=require("cookie-parser")
const authRoutes=require("./routes/Auth")
const productRoutes=require("./routes/Product")
const orderRoutes=require("./routes/Order")
const cartRoutes=require("./routes/Cart")
const brandRoutes=require("./routes/Brand")
const categoryRoutes=require("./routes/Category")
const userRoutes=require("./routes/User")
const addressRoutes=require('./routes/Address')
const reviewRoutes=require("./routes/Review")
const wishlistRoutes=require("./routes/Wishlist")
const uploadRoutes = require('./routes/Upload')
const path = require('path')
const { connectToDB } = require("./database/db")
const { seedIfEmpty } = require("./seed/seedIfEmpty")
const { syncAdmin } = require("./utils/syncAdmin")
const { syncNames } = require("./utils/syncNames")


// server init
const server=express()

// database connection, then seed only if the database is completely empty
// (free Render has no shell to run `npm run seed`; this never wipes data)
connectToDB().then(() => seedIfEmpty()).then(() => syncAdmin()).then(() => syncNames())


// middlewares
// ORIGIN may list several site addresses, comma-separated
// (e.g. https://elaurabyelaf.pk,https://www.elaurabyelaf.pk).
// The first one is also used for password-reset links.
const allowedOrigins=(process.env.ORIGIN||'').split(',').map((o)=>o.trim()).filter(Boolean)
server.use(cors({origin:allowedOrigins.length?allowedOrigins:process.env.ORIGIN,credentials:true,exposedHeaders:['X-Total-Count'],methods:['GET','POST','PATCH','DELETE']}))
server.use(express.json())
server.use(cookieParser())
server.use(morgan("tiny"))

// Serve uploaded static product images
server.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// routeMiddleware
server.use("/auth",authRoutes)
server.use("/users",userRoutes)
server.use("/products",productRoutes)
server.use("/orders",orderRoutes)
server.use("/cart",cartRoutes)
server.use("/brands",brandRoutes)
server.use("/categories",categoryRoutes)
server.use("/address",addressRoutes)
server.use("/reviews",reviewRoutes)
server.use("/wishlist",wishlistRoutes)
server.use("/upload",uploadRoutes)



server.get("/",(req,res)=>{
    res.status(200).json({message:'running'})
})

const PORT = process.env.PORT || 8000
server.listen(PORT,()=>{
    console.log(`server [STARTED] ~ port ${PORT}`);
})