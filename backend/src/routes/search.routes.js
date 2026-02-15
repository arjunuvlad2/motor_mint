const { SearchController } = require('../controllers/search.controller');

async function searchRoutes(fastify) {
  const controller = new SearchController();

  // Public routes
  fastify.get('/cars', controller.searchCars.bind(controller));
  fastify.get('/suggestions', controller.getSearchSuggestions.bind(controller));
  fastify.get('/popular', controller.getPopularSearches.bind(controller));
}

module.exports = { searchRoutes };
