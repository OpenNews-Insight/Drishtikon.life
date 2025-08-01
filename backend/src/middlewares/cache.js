// middlewares/cacheMiddleware.js
const redisClient = require('../cache/redisClient');

const cacheMiddleware = (duration = 3600) => {
    return async (req, res, next) => {
        const key = req.originalUrl || req.url;

        try {
            const cachedData = await redisClient.get(key);

            if (cachedData) {
                console.log('Serving from cache');
                return res.json(JSON.parse(cachedData));
            }

            // Override res.json to cache the response before sending
            const originalJson = res.json;
            res.json = (body) => {
                redisClient.set(key, JSON.stringify(body), duration)
                    .catch(err => console.error('Redis set error:', err));
                return originalJson.call(res, body);
            };

            next();
        } catch (err) {
            console.error('Cache middleware error:', err);
            next();
        }
    };
};

module.exports = cacheMiddleware;