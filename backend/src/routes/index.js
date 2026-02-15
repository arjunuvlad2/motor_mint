const { authRoutes } = require('./auth.routes');
const { carRoutes } = require('./car.routes');
const { categoryRoutes } = require('./category.routes');
const { statsRoutes } = require('./stats.routes');
const { favoriteRoutes } = require('./favorite.routes');
const { reviewRoutes } = require('./review.routes');
const { searchRoutes } = require('./search.routes');
const { uploadRoutes } = require('./upload.routes');
const { analyticsRoutes } = require('./analytics.routes');
const { notificationRoutes } = require('./notification.routes');
const { adminRoutes } = require('./admin.routes');
const { productRoutes } = require('./product.routes');

async function registerRoutes(fastify) {
  fastify.register(authRoutes, { prefix: '/api/auth' });
  fastify.register(carRoutes, { prefix: '/api/cars' });
  fastify.register(categoryRoutes, { prefix: '/api/categories' });
  fastify.register(statsRoutes, { prefix: '/api/stats' });
  fastify.register(favoriteRoutes, { prefix: '/api/favorites' });
  fastify.register(reviewRoutes, { prefix: '/api/reviews' });
  fastify.register(searchRoutes, { prefix: '/api/search' });
  fastify.register(uploadRoutes, { prefix: '/api/upload' });
  fastify.register(analyticsRoutes, { prefix: '/api/analytics' });
  fastify.register(notificationRoutes, { prefix: '/api/notifications' });
  fastify.register(adminRoutes, { prefix: '/api/admin' });
  fastify.register(productRoutes, { prefix: '/api/products' });

  // Health check
  fastify.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });
}

module.exports = { registerRoutes };

