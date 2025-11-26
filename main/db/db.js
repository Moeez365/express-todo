import mongoose from "mongoose";

export const db = async() =>{
    try {
        await mongoose.connect("mongodb://localhost:27017/todo");
        console.log("MongoDB connected");
    } catch (error) {   
        console.error("MongoDB connection error:", err);
    }
}