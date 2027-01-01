import mongoose from "mongoose"
import dotenv from "dotenv"
import express from "express"
import dns from "dns"
import cors from "cors"
import path from "path"
import productroutes from "./routes/Productroutes.js"
import adminroutes from "./routes/Adminroutes.js"
import userroutes from "./routes/Userroutes.js"
import { fileURLToPath } from 'url';



const __filename = fileURLToPath(import.meta.url); 
const __dirname = path.dirname(__filename);


dns.setServers(["1.1.1.1","8.8.8.8"])
const app =express()
dotenv.config()
app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("DB connected")
})
.catch((error)=>{
    console.log(error.message)
})

app.use("/api",productroutes)
app.use("/",adminroutes)
app.use("/",userroutes)

app.use("/uploads", express.static(path.join(__dirname, "uploads")))
const PORT = 5000
app.listen(PORT,()=>{
    console.log(`Server is connected in ${PORT}`)
})




