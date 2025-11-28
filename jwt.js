
const express=require("express")
const app=express()
const jwtRoutes=require('./Routes/jwtRoute')


app.use(express.json())
app.use("/",jwtRoutes)
app.listen(5000,()=>{
    console.log("serveer is running on port no 5000")
})
