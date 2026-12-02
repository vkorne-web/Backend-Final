import app from "./app.js";
import { connectDB } from "./config/db.js";
import { config } from "./config/config.js";

async function start() {
  await connectDB();
  app.listen(config.port, () => {
    console.log(`[SERVER] Escuchando en http://localhost:${config.port}`);
    console.log(`[SWAGGER] http://localhost:${config.port}/api/docs`);
  });
}

start();
