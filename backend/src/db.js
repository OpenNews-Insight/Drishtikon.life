const mongoose = require("mongoose");

// Extract connection details from environment variables
const username = process.env.MONGODB_USERNAME || "admin";
const password = process.env.MONGODB_PASSWORD;
const host = process.env.MONGODB_HOST || "localhost";
const port = process.env.MONGODB_PORT || "27017";
const database = process.env.MONGODB_DATABASE || "google_news_database";
const authSource = process.env.MONGODB_AUTH_SOURCE || "admin";
const isDev = process.env.NODE_ENV === "dev";

// Construct the connection string
let mongoUri;
if (process.env.MONGODB_URL) {
  // Use the full URL if provided
  mongoUri = process.env.MONGODB_URL;
} else if (username && password) {
  // Construct authenticated URL
  mongoUri = `mongodb://${username}:${password}@${host}:${port}/${database}?authSource=${authSource}`;
} else {
  // Fallback to unauthenticated local connection
  mongoUri = `mongodb://${host}:${port}/${database}`;
}

const commonOpts = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 30000,
};

mongoose.connect(mongoUri, {
  ...commonOpts,
  // directConnection: isDev,
});

const modelCache = {};

const createModelGetter = (connection, cache) => (collectionName) => {
  if (!cache[collectionName]) {
    const schema = new mongoose.Schema(
      {},
      {
        collection: collectionName,
        strict: false,
      }
    );
    cache[collectionName] = connection.model(collectionName, schema);
  }
  return cache[collectionName];
};

// Create getters for databases
const getModelForCollection = createModelGetter(
  mongoose.connection,
  modelCache
);

module.exports = { getModelForCollection };
