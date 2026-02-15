const { CarRepository } = require('../repositories/car.repository');
const { getPagination, getPaginationMeta } = require('../utils/pagination');
const { getCache, setCache } = require('../utils/cache');

class SearchService {
  constructor() {
    this.carRepository = new CarRepository();
    this.searchHistory = new Map();
  }

  async searchCars(query, page, limit, filters = {}) {
    const pagination = getPagination({ page, limit });
    
    // Build search filters
    const searchFilters = {
      ...filters,
      search: query,
    };

    const { cars, total } = await this.carRepository.findMany(searchFilters, pagination);
    const meta = getPaginationMeta(total, pagination.page, pagination.limit);

    // Track search query
    this.trackSearch(query);

    return { results: cars, meta };
  }

  async getSuggestions(query) {
    if (!query || query.length < 2) {
      return [];
    }

    const cacheKey = `search:suggestions:${query.toLowerCase()}`;
    const cached = await getCache(cacheKey);
    if (cached) {
      return cached;
    }

    // Get all cars for suggestion matching
    const { cars } = await this.carRepository.findMany({}, { skip: 0, take: 1000 });
    
    const queryLower = query.toLowerCase();
    const suggestions = new Set();

    cars.forEach((car) => {
      if (car.brand.toLowerCase().includes(queryLower)) {
        suggestions.add(car.brand);
      }
      if (car.model.toLowerCase().includes(queryLower)) {
        suggestions.add(car.model);
      }
    });

    const result = Array.from(suggestions).slice(0, 10);
    await setCache(cacheKey, result, 300); // 5 minutes

    return result;
  }

  async getPopularSearches() {
    const sorted = Array.from(this.searchHistory.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([query]) => query);

    return sorted;
  }

  trackSearch(query) {
    if (!query) return;
    
    const normalized = query.toLowerCase().trim();
    const count = this.searchHistory.get(normalized) || 0;
    this.searchHistory.set(normalized, count + 1);
  }
}

module.exports = { SearchService };
