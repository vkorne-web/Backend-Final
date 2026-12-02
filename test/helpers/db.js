import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { config } from "../../src/config/config.js";

let mongod;

/**
 * Conecta a una base de datos de testing.
 * - Si MONGO_TEST_URL apunta a un Mongo accesible, la usa.
 * - Si no, levanta un MongoDB en memoria automáticamente.
 */
export async function connectTestDB() {
  try {
    await mongoose.connect(config.mongoTestUrl, { serverSelectionTimeoutMS: 2000 });
    console.log("[TEST] Conectado a MongoDB de testing configurado");
  } catch {
    console.log("[TEST] MongoDB no disponible -> usando mongodb-memory-server");
    mongod = await MongoMemoryServer.create();
    await mongoose.connect(mongod.getUri());
  }
}

export async function disconnectTestDB() {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  if (mongod) await mongod.stop();
}

