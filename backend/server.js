import express from "express";
import cors from "cors";
import { createTables as createDBTables } from "./db/schema/index.js";
import { createTriggers } from "./db/triggers/index.js";
import customerRoutes from "./routes/user/customerRoutes.js";
import productRoutes from "./routes/user/productRoutes.js";
import productChildRoutes from "./routes/user/productChildRoutes.js";
import productRoutesAdmin from "./routes/admin/productRoutes.js";
import { pool } from "./db/index.js";

const app = express();
const port = 3000;

if (!process.env.FRONTEND_URL)
  throw new Error("FRONTEND_URL is not set in .env file");

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
    credentials: true, // allows for cookies
  }),
);

app.use(express.json());

// For admin
app.use("/api/admin/products", productRoutesAdmin);

// For user
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/productsChild", productChildRoutes);

async function initDB() {
  await createDBTables();
  await createTriggers();
}

async function startBackend() {
  try {
    // await initDB();

    const server = app.listen(port, () =>
      console.log(`Server is running on http://localhost:${port}`),
    );

    // Graceful shutdown
    const shutdown = async () => {
      console.log("Shutting down server...");

      server.close(async () => {
        try {
          await pool.end();
          console.log("Database pool closed.");
          process.exit(0);
        } catch (err) {
          console.error("Error closing database pool:", err);
          process.exit(1);
        }
      });
    };

    process.once("SIGINT", shutdown);
    process.once("SIGTERM", shutdown);
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startBackend();

export default app;
