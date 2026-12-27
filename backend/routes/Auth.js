const express=require('express')
const router=express.Router()
const authController=require("../controllers/Auth")
const { verifyToken } = require('../middleware/VerifyToken')
const { authRateLimit } = require('../middleware/RateLimit')

router
    .post("/signup",authRateLimit,authController.signup)
    .post('/login',authRateLimit,authController.login)
    .post("/verify-otp",authRateLimit,authController.verifyOtp)
    .post("/resend-otp",authRateLimit,authController.resendOtp)
    .post("/forgot-password",authRateLimit,authController.forgotPassword)
    .post("/reset-password",authRateLimit,authController.resetPassword)
    .get("/check-auth",verifyToken,authController.checkAuth)
    .get('/logout',authController.logout)


module.exports=router