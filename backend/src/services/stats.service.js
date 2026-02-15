const { StatsRepository } = require('../repositories/stats.repository');
const { getCache, setCache, deleteCache } = require('../utils/cache');
const { NotFoundError } = require('../utils/errors');

class StatsService {
  constructor() {
    this.statsRepository = new StatsRepository();
  }

  async getStatsByCarId(carId) {
    const cacheKey = `stats:car:${carId}`;
    const cached = await getCache(cacheKey);
    if (cached) {
      return cached;
    }

    const stats = await this.statsRepository.findByCarId(carId);
    if (!stats) {
      throw new NotFoundError('Car stats not found');
    }

    await setCache(cacheKey, stats, 600); // 10 minutes

    return stats;
  }

  async createStats(input) {
    const stats = await this.statsRepository.create(input);

    // Invalidate cache
    await deleteCache(`stats:car:${input.carId}`);
    await deleteCache(`car:${input.carId}`);

    return stats;
  }

  async updateStats(carId, input) {
    const stats = await this.statsRepository.update(carId, input);

    // Invalidate cache
    await deleteCache(`stats:car:${carId}`);
    await deleteCache(`car:${carId}`);

    return stats;
  }

  async deleteStats(carId) {
    await this.statsRepository.delete(carId);

    // Invalidate cache
    await deleteCache(`stats:car:${carId}`);
    await deleteCache(`car:${carId}`);
  }
}

module.exports = { StatsService };

