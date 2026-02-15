const { NotificationController } = require('../controllers/notification.controller');
const { authenticate } = require('../middleware/auth');

async function notificationRoutes(fastify) {
  const controller = new NotificationController();

  // All routes require authentication
  fastify.get(
    '/',
    { preHandler: authenticate },
    controller.getUserNotifications.bind(controller)
  );
  fastify.get(
    '/unread-count',
    { preHandler: authenticate },
    controller.getUnreadCount.bind(controller)
  );
  fastify.put(
    '/:id/read',
    { preHandler: authenticate },
    controller.markAsRead.bind(controller)
  );
  fastify.put(
    '/read-all',
    { preHandler: authenticate },
    controller.markAllAsRead.bind(controller)
  );
  fastify.delete(
    '/:id',
    { preHandler: authenticate },
    controller.deleteNotification.bind(controller)
  );
}

module.exports = { notificationRoutes };
