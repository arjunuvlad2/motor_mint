// Simple in-memory storage (replace with actual database later)
const { NotFoundError } = require('../utils/errors');

const stats = new Map();

class StatsRepository {
  async findByCarId(carId) {
    return Array.from(stats.values()).find((s) => s.carId === carId) || null;
  }

  async findById(id) {
    return stats.get(id) || null;
  }

  async create(data) {
    const stat = {
      id: `stats_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    stats.set(stat.id, stat);
    return stat;
  }

  async update(carId, data) {
    const stat = await this.findByCarId(carId);
    if (!stat) {
      throw new Error('Car stats not found');
    }

    const updated = { ...stat, ...data, updatedAt: new Date() };
    stats.set(stat.id, updated);
    return updated;
  }

  async delete(carId) {
    const stat = await this.findByCarId(carId);
    if (!stat) {
      throw new Error('Car stats not found');
    }
    stats.delete(stat.id);
  }
}

module.exports = { StatsRepository };
