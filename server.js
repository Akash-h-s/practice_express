const express=require("express")
const app=express()
const userRoutes=require("./Routes/userRoutes")
const loginRoute=require('./Routes/loginRoute')
require("dotenv").config()

app.use(express.json())

app.use('/auth',userRoutes)
app.use('/login',loginRoute)

const Port = process.env.PORT || 5000;


app.listen(Port,()=>{
    console.log(`server is running in port no ${Port}`)
})