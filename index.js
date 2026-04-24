import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import noteRoutes from './routes/note.route.js'

const app = express();
dotenv.config();
const port = process.env.PORT || 4002;

try{
    mongoose.connect(process.env.MONGO_URL)
    console.log("Connected to database1234")
}catch(error){
    console.log("Error connecting to Mongodb",error)
}

app.use("/api/v1/noteapp",noteRoutes)

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});