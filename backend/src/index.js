const express = require("express");
const cors = require("cors");
const redisClient = require("./cache/redisClient");
require("dotenv").config();

// Initialize cache warmer (this will start the cron jobs)
require("./utils/cacheWarmer");

const app = express();

app.use(cors());

// Middleware to handle JSON requests
app.use(express.json());

// Middleware to handle URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Routes
const categoryEventNewsRoutes = require("./routes/categoryEventNews");
const imageRoutes = require("./routes/image");

// Use routes
app.use("/api", categoryEventNewsRoutes);
app.use("/api", imageRoutes);

// and start server
const startServer = async () => {
  try {
    await redisClient.connect();
    app.listen(3031, () => {
      console.log("Server running on port 3031");
      console.log("Cache warming system initialized");
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
