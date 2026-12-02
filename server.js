// ---------------------------------------------------------------------------
// server.js
// Entry point of the back end: connects to MongoDB and starts the Express server.
//   npm start            -> node server.js
//   npm run dev          -> nodemon server.js (restarts on every change)
//   cd client && npm run dev -> React client + this server at the same time
// ---------------------------------------------------------------------------
import mongoose from "mongoose";
import config from "./config/config.js";
import app from "./server/express.js";

// ----- MongoDB connection ----------------------------------------------------
mongoose.connection.on("error", (err) => {
  console.error(`MongoDB connection error: ${err.message}`);
});

const connectToDatabase = async () => {
  try {
    // "dbName" makes sure the "Portfolio" database is used whatever the connection string says.
    await mongoose.connect(config.mongoUri, { dbName: config.dbName });
    console.log(`Connected to the database "${config.dbName}" on MongoDB.`);
  } catch (err) {
    console.error(`Could not connect to the database: ${err.message}`);
    console.error("Check MONGODB_URI in your .env file and that your IP address is allowed in MongoDB Atlas.");
  }
};

connectToDatabase();

// ----- HTTP server -----------------------------------------------------------
app.listen(config.port, (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(`App running in port ${config.port}`);
  console.log(`Open http://localhost:${config.port}/ in your browser.`);
});
