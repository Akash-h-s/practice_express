const express=require("express")
const loginValidation=require("../Validation/loginValidation")
const login = require("../Controllers/loginController")
const router=express.Router()

router.post('/',loginValidation,login)

module.exports=router