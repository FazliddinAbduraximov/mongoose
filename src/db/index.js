import { connect } from "mongoose";
import { config } from "dotenv";
config();

export const connectDb = async () => {
    try {
        await connect(process.env.MONGO_URIONLINE);
        console.log('Database connected');
    } catch (error) {
        console.log('error on connecting to the database', error.message);
        process.exit(1);
    }
}