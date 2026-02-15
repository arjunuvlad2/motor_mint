const { AnalyticsRepository } = require('../repositories/analytics.repository');

class AnalyticsService {
  constructor() {
    this.analyticsRepository = new AnalyticsRepository();
  }

  async getDashboardStats() {
    return this.analyticsRepository.getDashboardStats();
  }

  async getCarViews(carId) {
    return this.analyticsRepository.getCarViews(carId);
  }

  async getUserActivity(userId, days) {
    return this.analyticsRepository.getUserActivity(userId, days);
  }

  async getPopularCars(limit) {
    return this.analyticsRepository.getPopularCars(limit);
  }

  async trackCarView(carId, userId) {
    return this.analyticsRepository.trackCarView(carId, userId);
  }

  async trackSearch(query, userId) {
    return this.analyticsRepository.trackSearch(query, userId);
  }
}

module.exports = { AnalyticsService };
