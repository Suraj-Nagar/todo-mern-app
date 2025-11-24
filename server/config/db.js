import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();
export default async function connectionTodb() {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URL);
        if (connection) {
            console.log(`connected to database ${connection.connection.host}`);

        }
    } catch (error) {
        console.log("Database connection error:",error);
        
    }


};