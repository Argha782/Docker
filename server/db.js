import mongoose from "mongoose";

 export const db = async()=>{
    try {
        mongoose.connection.on("connected",()=>{
            console.log("Database connected successfully");
        })
        let mongodbURI=process.env.MONGODB_URI
        if(!mongodbURI){
            console.log("URI not available");
            return;
        }
        mongoose.connect(mongodbURI)
    } catch (error) {
        console.log("Error connecting to database",error);
    }
}