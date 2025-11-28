const express=require("express")
const router=express.Router()
const {login,signup,getuser}=require("../Controllers/jwtController")


router.post('/login',login)
router.post('/signup',signup)
router.get('/getuser',getuser)

module.exports=router

