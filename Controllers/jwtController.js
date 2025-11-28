
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken")
const user=[]
const getuser=(req,res)=>{
    res.json({user})
}
const signup=async (req,res) => {
    const {name,email,password}=req.body
    
    if(!name || !email || !password )
        return res.status(404).json({msg:"all the fields are required"})
    const check_user=user.find(e=>e.email===email)
    if(check_user)
        return res.status(404).json({msg:"user already exist"})
    const hash_password=await bcrypt.hash(password,10)
    const newuser={name,email,password:hash_password}
    user.push(newuser)
    res.json(user)
    
}
const login=async(req,res,next)=>{
    const {email,password}=req.body;
    if(!password|| !email)
        return res.status(404).json({msg:"both fields are required"})
    const loged_user=user.find(e=>e.email===email)
    if(!loged_user)
        return res.status(404).json({msg:"user does not exist"})
    const check_password=await bcrypt.compare(password,loged_user.password)
    if(!check_password)
        return res.status(404).json({msg:"invalid password"})
    const token=jwt.sign({email:loged_user.email},"123456789",{expiresIn:"1h"})

    return res.json({msg:"user login sucessfull",email,token}
    )

}
module.exports={
    signup,
    login,
    getuser
}