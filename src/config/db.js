import mongoose from "mongoose";

export const connectDb = async (req, res) => {
    if (mongoose.connection.readyState >= 1) return

    try {
        const connectionDB = await mongoose.connect(process.env.MONGO_URI)
        console.log(`mongodb connected ${connectionDB.connection.host}`)


    } catch (error) {
        console.error("mongo db connection failed", error.message)
        throw error
    }
}