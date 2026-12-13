import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI;

        if(!mongoURI) {
            throw new Error("MONGO_URI is missing from .env")
        }
        await mongoose.connect(mongoURI);

        console.log("MONGODB CONNECTED SUCCESSFULLY !   ")
    } catch (error) {
        console.error("Error connecting to MONGO", error);
        process.exit(1); // Exit the process with an error code
    }
}