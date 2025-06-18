require("dotenv").config();

module.exports = {
  JWT_SECRET: process.env.NODE_JWT_SECRET,
  BASE_URL: process.env.BASE_URL || "http://localhost:3003",
  MONGO_URI:
    process.env.MONGODB_URL || "mongodb://localhost/google_news_database",
};
