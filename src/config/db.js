import mongoose from "mongoose";
import { config } from "./config.js";

export async function connectDB(url = config.mongoUrl) {
  try {
    await mongoose.connect(url);
    console.log(`[DB] Conectado a MongoDB: ${mongoose.connection.name}`);
  } catch (error) {
    console.error("[DB] Error de conexion:", error.message);
    throw error;
  }
}
