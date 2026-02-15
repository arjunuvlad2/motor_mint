const { StatsController } = require('../controllers/stats.controller');
const { authenticate, requireRole } = require('../middleware/auth');

async function statsRoutes(fastify) {
  const controller = new StatsController();

  // Public routes
  fastify.get('/:carId', controller.getStatsByCarId.bind(controller));

  // Admin routes
  fastify.post(
    '/',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.createStats.bind(controller)
  );
  fastify.put(
    '/:carId',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.updateStats.bind(controller)
  );
  fastify.delete(
    '/:carId',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.deleteStats.bind(controller)
  );
}

module.exports = { statsRoutes };

