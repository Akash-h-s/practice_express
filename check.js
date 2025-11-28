const express=require("express")
const bcrypt=require("bcrypt")
const app=express()
const people=require('./people')
app.use(express.json());


app.get('/login',(req,res,next)=>{
    res.send(people)
    
})
app.post('/login',async(req,res)=>{
    const {name,password}=req.body
    const existing=people.find((user)=>name===user.name)
    if(!existing)
        return res.send("user does not exist")
    const check=await bcrypt.compare(password,"123456")
    console.log(check)
     const hashedpassword=  await bcrypt.hash(password,10)
     console.log(hashedpassword)
    if(!name)
        res.json({sucess:"failed",message:"user not exist in the list"})

})



app.listen(6000,()=>{
    console.log("server is running in port number 60000")
})