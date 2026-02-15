const { AdminController } = require('../controllers/admin.controller');
const { authenticate, requireRole } = require('../middleware/auth');

async function adminRoutes(fastify) {
  const controller = new AdminController();

  // All routes require admin role
  fastify.get(
    '/users',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.getAllUsers.bind(controller)
  );
  fastify.put(
    '/users/:userId/role',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.updateUserRole.bind(controller)
  );
  fastify.delete(
    '/users/:userId',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.deleteUser.bind(controller)
  );
  fastify.get(
    '/stats',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.getSystemStats.bind(controller)
  );
  fastify.get(
    '/export',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.exportData.bind(controller)
  );
}

module.exports = { adminRoutes };
