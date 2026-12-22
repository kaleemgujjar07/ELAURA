const express=require('express')
const productController=require("../controllers/Product")
const { verifyAdmin } = require("../middleware/VerifyAdmin")
const router=express.Router()

router
    .post("/",verifyAdmin,productController.create)
    .get("/",productController.getAll)
    .get("/:id",productController.getById)
    .patch("/undelete/:id",verifyAdmin,productController.undeleteById)
    .patch("/:id",verifyAdmin,productController.updateById)
    .delete("/:id",verifyAdmin,productController.deleteById)

module.exports=router
