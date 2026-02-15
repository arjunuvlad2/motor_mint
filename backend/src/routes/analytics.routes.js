const { AnalyticsController } = require('../controllers/analytics.controller');
const { authenticate, requireRole } = require('../middleware/auth');

async function analyticsRoutes(fastify) {
  const controller = new AnalyticsController();

  // Admin routes only
  fastify.get(
    '/dashboard',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.getDashboardStats.bind(controller)
  );
  fastify.get(
    '/cars/:carId/views',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.getCarViews.bind(controller)
  );
  fastify.get(
    '/users/:userId/activity',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.getUserActivity.bind(controller)
  );
  fastify.get(
    '/cars/popular',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.getPopularCars.bind(controller)
  );
}

module.exports = { analyticsRoutes };
