const redis = require('redis');

class RedisClient {
    constructor() {
        this.client = redis.createClient({
            url: process.env.REDIS_URL || 'redis://localhost:6379',
            socket: {
                reconnectStrategy: (retries) => {
                    if (retries > 10) {
                        return new Error('Max retries reached');
                    }
                    return Math.min(retries * 100, 3000);
                }
            }
        });

        this.client.on('error', (err) => console.error('Redis Client Error', err));
        this.client.on('connect', () => console.log('Redis Client Connected'));
        this.client.on('ready', () => console.log('Redis Client Ready'));
        this.client.on('end', () => {
            console.log('Redis Client Connection Ended');
            this.isConnected = false;
        });

        this.isConnected = false;
    }

    async connect(retries = 5, delay = 1000) {
        if (!this.isConnected) {
            for (let i = 0; i < retries; i++) {
                try {
                    await this.client.connect();
                    this.isConnected = true;
                    return;
                } catch (err) {
                    console.error(`Redis connection attempt ${i + 1} failed:`, err);
                    if (i < retries - 1) {
                        await new Promise(resolve => setTimeout(resolve, delay));
                    }
                }
            }
            throw new Error('Failed to connect to Redis after multiple attempts');
        }
    }

    async healthCheck() {
        try {
            if (!this.isConnected) {
                await this.connect();
            }
            await this.client.ping();
            return true;
        } catch (error) {
            console.error('Redis health check failed:', error);
            return false;
        }
    }

    async get(key) {
        try {
            const data = await this.client.get(key);
            if (data) {
                console.log(`Serving from cache: ${key}`);
            } else {
                console.log(`Cache miss for key: ${key}`);
            }
            return data;
        } catch (error) {
            console.error(`Error getting key ${key}:`, error);
            throw error;
        }
    }

    async set(key, value, ttl = 3600) { // default TTL 1 hour
        try {
            return await this.client.set(key, value, { EX: ttl });
        } catch (error) {
            console.error(`Error setting key ${key}:`, error);
            throw error;
        }
    }

    async del(key) {
        try {
            return await this.client.del(key);
        } catch (error) {
            console.error(`Error deleting key ${key}:`, error);
            throw error;
        }
    }

    async flushAll() {
        try {
            return await this.client.flushAll();
        } catch (error) {
            console.error('Error flushing Redis:', error);
            throw error;
        }
    }

    async disconnect() {
        if (this.isConnected) {
            try {
                await this.client.quit();
                this.isConnected = false;
            } catch (error) {
                console.error('Error disconnecting from Redis:', error);
                throw error;
            }
        }
    }
}

const redisClient = new RedisClient();
module.exports = redisClient;