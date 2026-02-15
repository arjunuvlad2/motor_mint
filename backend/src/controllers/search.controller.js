const { SearchService } = require('../services/search.service');
const { sendResponse } = require('../utils/response');
const { searchSchema } = require('../validations/search.validation');

class SearchController {
  constructor() {
    this.searchService = new SearchService();
  }

  async searchCars(request, reply) {
    const { query } = searchSchema.parse({ query: request.query });
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const filters = query.filters ?? {};
    const result = await this.searchService.searchCars(query.q, page, limit, filters);
    return sendResponse(reply, 200, result.results, 'Search completed', result.meta);
  }

  async getSearchSuggestions(request, reply) {
    const q = (request.query && request.query.q) ?? '';
    const suggestions = await this.searchService.getSuggestions(q);
    return sendResponse(reply, 200, suggestions, 'Suggestions retrieved');
  }

  async getPopularSearches(request, reply) {
    const popular = await this.searchService.getPopularSearches();
    return sendResponse(reply, 200, popular, 'Popular searches retrieved');
  }
}

module.exports = { SearchController };
