const { FavoriteController } = require('../controllers/favorite.controller');
const { authenticate } = require('../middleware/auth');

async function favoriteRoutes(fastify) {
  const controller = new FavoriteController();

  // All routes require authentication
  fastify.get('/', { preHandler: authenticate }, controller.getUserFavorites.bind(controller));
  fastify.post('/', { preHandler: authenticate }, controller.addFavorite.bind(controller));
  fastify.delete(
    '/:carId',
    { preHandler: authenticate },
    controller.removeFavorite.bind(controller)
  );
}

module.exports = { favoriteRoutes };

