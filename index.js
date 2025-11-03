import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import routes from "./server/routes.js";
const app = express();
const port = 3000;
// Load environment variables from .env file
dotenv.config();
// MongoDB connection
const uri = process.env.mongodbURI;

mongoose.connect(uri);
const db = mongoose.connection;
db.on("error", console.error.bind(console, "MongoDB connection error:"));
db.once("open", () => {
  console.log("Connected to MongoDB");
});
// Middleware to parse JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Middleware to serve static files
app.use(express.static("public"));
// Middleware to handle CORS
// Use CORS middleware
app.use(cors());
// Basic route
app.use("/api",routes)

app.get("/", (req, res) => {

  res.send("Hello, world! flutter backend project hai ");
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
