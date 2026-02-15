const { AnalyticsService } = require('../services/analytics.service');
const { sendResponse } = require('../utils/response');

class AnalyticsController {
  constructor() {
    this.analyticsService = new AnalyticsService();
  }

  async getDashboardStats(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const stats = await this.analyticsService.getDashboardStats();
    return sendResponse(reply, 200, stats, 'Dashboard stats retrieved successfully');
  }

  async getCarViews(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const { params } = request.params;
    const views = await this.analyticsService.getCarViews(params.carId);
    return sendResponse(reply, 200, views, 'Car views retrieved successfully');
  }

  async getUserActivity(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const { query } = request.query;
    const activity = await this.analyticsService.getUserActivity(query.userId, query.days || 7);
    return sendResponse(reply, 200, activity, 'User activity retrieved successfully');
  }

  async getPopularCars(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const { query } = request.query;
    const cars = await this.analyticsService.getPopularCars(query.limit || 10);
    return sendResponse(reply, 200, cars, 'Popular cars retrieved successfully');
  }
}

module.exports = { AnalyticsController };
