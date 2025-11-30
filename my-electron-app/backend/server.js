import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "node:path";
import { pathToFileURL } from "node:url";

import clientRoutes from "./routes/clientRoutes.js";
import prescriptionRoutes from "./routes/prescriptionRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import pdfRoutes from "./routes/pdfRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});

const app = express();
const PORT = Number(process.env.PORT) || 5174;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/optic-app";

app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  })
);

app.use((req, res, next) => {
  const origin = req.headers.origin || "*";
  res.header("Access-Control-Allow-Origin", origin);
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/clients", clientRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/pdf", pdfRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

app.use(errorHandler);

let serverInstance;
let connectionPromise;

async function connectToDatabase() {
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGODB_URI)
      .then(() => {
        console.log("Connected to MongoDB");
        return mongoose.connection;
      })
      .catch((error) => {
        connectionPromise = undefined;
        throw error;
      });
  }
  return connectionPromise;
}

export async function startServer() {
  if (serverInstance) {
    return serverInstance;
  }

  await connectToDatabase();

  serverInstance = await new Promise((resolve, reject) => {
    const server = app
      .listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        resolve(server);
      })
      .on("error", (error) => {
        console.error("Server startup error:", error);
        reject(error);
      });
  });

  return serverInstance;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
  });
}

export default app;
