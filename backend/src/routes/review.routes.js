const { ReviewController } = require('../controllers/review.controller');
const { authenticate } = require('../middleware/auth');

async function reviewRoutes(fastify) {
  const controller = new ReviewController();

  // Public routes
  fastify.get('/', controller.getReviews.bind(controller));
  fastify.get('/:id', controller.getReviewById.bind(controller));

  // Authenticated routes
  fastify.post('/', { preHandler: authenticate }, controller.createReview.bind(controller));
  fastify.put('/:id', { preHandler: authenticate }, controller.updateReview.bind(controller));
  fastify.delete('/:id', { preHandler: authenticate }, controller.deleteReview.bind(controller));
}

module.exports = { reviewRoutes };
