// ---------------------------------------------------------------------------
// config.js
// Central place for the server configuration. Values come from the ".env" file
// located in the project root. The path is resolved relative to this file so
// the server can be started from any folder (for example from "client/" with
// "nodemon ../server.js").
// ---------------------------------------------------------------------------
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(currentDirectory, "../.env") });

const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 5000,
  // The assignment requires a database called "Portfolio".
  dbName: process.env.DB_NAME || "Portfolio",
  // Falls back to a local MongoDB instance when no connection string is provided.
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017",
  jwtSecret: process.env.JWT_SECRET || "development-only-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  seedUserPassword: process.env.SEED_USER_PASSWORD || "Portfolio#2026",
};

export default config;
