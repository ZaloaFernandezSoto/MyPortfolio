// ---------------------------------------------------------------------------
// express.js
// Builds the Express application: middleware, routes and error handling.
// The HTTP server itself is started in the root "server.js".
// ---------------------------------------------------------------------------
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import config from "../config/config.js";
import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import qualificationRoutes from "./routes/qualification.routes.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// ----- Middleware -----------------------------------------------------------
app.use(express.json()); // parses JSON request bodies
app.use(express.urlencoded({ extended: true })); // parses form bodies
app.use(cookieParser()); // reads the "t" cookie that holds the JWT
app.use(helmet()); // sets secure HTTP headers
app.use(cors({ origin: config.clientOrigin, credentials: true })); // allows the React client

app.use(compression()); // gzip responses

// In production Express also serves the built React app (one service, one URL).
const clientBuild = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../client/dist");
const indexPage = path.join(clientBuild, "index.html");
if (fs.existsSync(indexPage)) {
  app.use("/assets", express.static(path.join(clientBuild, "assets"), { maxAge: "1y", immutable: true }));
  app.use(express.static(clientBuild, { maxAge: "1h" }));
  // Page addresses such as /projects are handled by React Router.
  app.get(/^\/(?!api|auth|hello).*/, (req, res) => res.sendFile(indexPage));
}

// ----- Basic routes ---------------------------------------------------------
app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

// First server check required by the assignment (plain text response).
app.get("/hello", (req, res) => {
  res.type("text").send("Hello World");
});

// ----- API routes -----------------------------------------------------------
app.use("/", authRoutes);
app.use("/", contactRoutes);
app.use("/", projectRoutes);
app.use("/", qualificationRoutes);
app.use("/", userRoutes);

// ----- Error handling -------------------------------------------------------
// Unknown URL.
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Errors thrown by the authentication middleware (missing, invalid or expired token) and any
// other unexpected error. Four arguments are what mark this function as an error handler.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    return res.status(401).json({ error: `${err.name}: ${err.message}` });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in the request body" });
  }
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
});

export default app;
