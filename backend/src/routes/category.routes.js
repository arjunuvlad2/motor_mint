const { CategoryController } = require('../controllers/category.controller');
const { authenticate, requireRole } = require('../middleware/auth');

async function categoryRoutes(fastify) {
  const controller = new CategoryController();

  // Public routes
  fastify.get('/', controller.getCategories.bind(controller));
  fastify.get('/:id', controller.getCategoryById.bind(controller));

  // Admin routes
  fastify.post(
    '/',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.createCategory.bind(controller)
  );
  fastify.put(
    '/:id',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.updateCategory.bind(controller)
  );
  fastify.delete(
    '/:id',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.deleteCategory.bind(controller)
  );
}

module.exports = { categoryRoutes };

