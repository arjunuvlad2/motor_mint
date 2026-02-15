const { UploadController } = require('../controllers/upload.controller');
const { authenticate, requireRole } = require('../middleware/auth');
const multipart = require('@fastify/multipart');

async function uploadRoutes(fastify) {
  // Register multipart plugin
  await fastify.register(multipart);

  const controller = new UploadController();

  // Authenticated routes (Admin only for uploads)
  fastify.post(
    '/image',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.uploadImage.bind(controller)
  );
  fastify.post(
    '/images',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.uploadMultipleImages.bind(controller)
  );
  fastify.delete(
    '/image/:filename',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    controller.deleteImage.bind(controller)
  );
}

module.exports = { uploadRoutes };
