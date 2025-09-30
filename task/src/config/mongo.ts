import mongoose from "mongoose";
import { env } from "../config/env";

export async function connectToMongoDB() {
    try {
        await mongoose.connect(`${env.DATABASE_URL}`);
        console.log('Connected to MongoDB In Task');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
}