import express from "express";
import {PORT,MongoDBURL} from './config.js'
import mongoose from "mongoose";
import bookRoute from "./routes/bookRoute.js";
import cors from 'cors';

const app=express();




// middleware for handling cors 
// 1. Allow all origins with default of cors
app.use(cors())
// 2. Allow custom origins
// ✅ Enable CORS for React frontend
app.use(cors({
  origin: "http://localhost:5173",   // React frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json())


mongoose.connect(MongoDBURL)
.then(()=>{
    console.log("Mongo db is connected")
})
.catch((error)=>{
    console.log(error)
})

app.use('/api',bookRoute)

app.listen(PORT,()=>{
    console.log("server is running")
})