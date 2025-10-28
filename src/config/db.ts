import mongoose from "mongoose";
import { CONFIG } from "./index";

export const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(CONFIG.MONGO_URI);
    console.log("MongoDB conectado:", conn.connection.host);
  } catch (err: any) {
    console.error("Error MongoDB:", err.message);
    process.exit(1);
  }
};
