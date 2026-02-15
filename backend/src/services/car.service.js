const { CarRepository } = require('../repositories/car.repository');
const { getPagination, getPaginationMeta } = require('../utils/pagination');
const { getCache, setCache, deleteCachePattern, deleteCache } = require('../utils/cache');
const { NotFoundError } = require('../utils/errors');

class CarService {
  constructor() {
    this.carRepository = new CarRepository();
  }

  async getCars(filters, page, limit) {
    const pagination = getPagination({ page, limit });

    // Build cache key
    const cacheKey = `cars:${JSON.stringify({ filters, ...pagination })}`;

    // Try to get from cache
    const cached = await getCache(cacheKey);
    if (cached) {
      return cached;
    }

    const { cars, total } = await this.carRepository.findMany(filters, pagination);

    const meta = getPaginationMeta(total, pagination.page, pagination.limit);

    const result = { cars, meta };

    // Cache the result
    await setCache(cacheKey, result, 300); // 5 minutes

    return result;
  }

  async getCarById(id) {
    const cacheKey = `car:${id}`;
    const cached = await getCache(cacheKey);
    if (cached) {
      return cached;
    }

    const car = await this.carRepository.findById(id);
    if (!car) {
      throw new NotFoundError('Car not found');
    }

    await setCache(cacheKey, car, 600); // 10 minutes

    return car;
  }

  async createCar(input) {
    const car = await this.carRepository.create(input);

    // Invalidate cache
    await deleteCachePattern('cars:*');

    return car;
  }

  async updateCar(id, input) {
    const car = await this.carRepository.update(id, input);

    // Invalidate cache
    await deleteCachePattern('cars:*');
    await deleteCache(`car:${id}`);

    return car;
  }

  async deleteCar(id) {
    await this.carRepository.delete(id);

    // Invalidate cache
    await deleteCachePattern('cars:*');
    await deleteCache(`car:${id}`);
  }
}

module.exports = { CarService };

