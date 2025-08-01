const cron = require('node-cron');
const redisClient = require('../cache/redisClient');
const { getCategoryEventNews, getFeaturedNews } = require('../controllers/categoryEventNewsController');

// Cache durations in seconds
const cacheDurations = {
  default: 3600, // 5 minutes
  featured: 3600, // 5 minutes
  category: 3600, // 5 minutes
};

async function generateCacheWarmTargets() {
  const categories = ["বাংলাদেশ", "বিশ্ব", "ব্যবসায়", "খেলাধূলা", "বিনোদন"];
  
  // Fast targets - cache every 1 minute
  const fastTargets = [
    // Featured articles endpoint
    {
      key: '/api/featured-article/',
      req: {
        originalUrl: '/api/featured-article/',
        url: '/api/featured-article/',
        method: 'GET',
        query: {}
      },
      handler: getFeaturedNews,
      duration: cacheDurations.featured
    }
  ];

  // Add category endpoints for first page (most commonly accessed)
  categories.forEach(category => {
    const encodedCategory = encodeURIComponent(category);
    fastTargets.push({
      key: `/api/${encodedCategory}/article/?page=1&page_size=11`,
      req: {
        originalUrl: `/api/${encodedCategory}/article/?page=1&page_size=11`,
        url: `/api/${encodedCategory}/article/?page=1&page_size=11`,
        method: 'GET',
        params: { category },
        query: { page: '1', page_size: '11' },
        protocol: 'http',
        get: (header) => 'localhost:3000', // Default host
        baseUrl: '/api',
        path: `/${category}/article/`
      },
      handler: getCategoryEventNews,
      duration: cacheDurations.category
    });
  });

  // Slow targets - additional pages for categories
  const slowTargets = [];
  
  // Add additional pages for categories (pages 2-5)
  categories.forEach(category => {
    const encodedCategory = encodeURIComponent(category);
    for (let page = 2; page <= 5; page++) {
      slowTargets.push({
        key: `/api/${encodedCategory}/article/?page=${page}&page_size=11`,
        req: {
          originalUrl: `/api/${encodedCategory}/article/?page=${page}&page_size=11`,
          url: `/api/${encodedCategory}/article/?page=${page}&page_size=11`,
          method: 'GET',
          params: { category },
          query: { page: page.toString(), page_size: '11' },
          protocol: 'http',
          get: (header) => 'localhost:3000',
          baseUrl: '/api',
          path: `/${category}/article/`
        },
        handler: getCategoryEventNews,
        duration: cacheDurations.category
      });
    }
  });

  return { fastTargets, slowTargets };
}

async function warmCache(targets, scheduleName) {
    console.log(`Warming cache for ${scheduleName} (${targets.length} targets)...`);
    for (const target of targets) {
      const fakeReq = target.req;
      if (!fakeReq.query) fakeReq.query = {};
      const fakeRes = {
        status(statusCode) {
          this.statusCode = statusCode;
          return this;
        },
        json(data) {
          const duration = target.duration || cacheDurations.default;
          redisClient.set(target.key, JSON.stringify(data), duration);
        }
      };
      try {
        await target.handler(fakeReq, fakeRes, () => { });
        console.log(`Cache warmed for ${target.key} (duration: ${target.duration || cacheDurations.default}s)`);
      } catch (err) {
        console.error(`Error warming cache for ${target.key}`, err);
      }
    }
  }
  
  // Schedule fast cache warming every 1 minute (featured + category first pages)
  cron.schedule('*/1 * * * *', async () => {
    const { fastTargets } = await generateCacheWarmTargets();
    await warmCache(fastTargets, 'Fast Cache (1 min)');
  });
  
  // Schedule slow cache warming every 5 minutes (additional category pages)
  cron.schedule('*/5 * * * *', async () => {
    const { slowTargets } = await generateCacheWarmTargets();
    await warmCache(slowTargets, 'Slow Cache (5 min)');
  });
  
  // Run initial cache warming on server start
  (async () => {
    console.log('Starting initial cache warming...');
    try {
      // Wait for Redis to be ready by checking ping
      let retries = 0;
      const maxRetries = 10;
      
      while (retries < maxRetries) {
        try {
          await redisClient.client.ping();
          console.log('Redis connection confirmed ready');
          break;
        } catch (error) {
          retries++;
          console.log(`Waiting for Redis connection... (attempt ${retries}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
      
      if (retries >= maxRetries) {
        throw new Error('Redis connection not ready after maximum retries');
      }
      
      const { fastTargets, slowTargets } = await generateCacheWarmTargets();
      await warmCache(fastTargets, 'Initial Fast Cache');
      await warmCache(slowTargets, 'Initial Slow Cache');
      console.log('Initial cache warming completed');
    } catch (error) {
      console.error('Initial cache warming failed:', error);
    }
  })();
  
  module.exports = { generateCacheWarmTargets, warmCache };