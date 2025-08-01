const cacheMiddleware = require("./cache");

const dynamicCacheMiddleware = (req, res, next) => {
  return cacheMiddleware(60)(req, res, next);
};

module.exports = dynamicCacheMiddleware;
