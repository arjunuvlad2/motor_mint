const { StatsService } = require('../services/stats.service');
const { sendResponse } = require('../utils/response');
const {
  createStatsSchema,
  updateStatsSchema,
  getStatsSchema,
  deleteStatsSchema,
} = require('../validations/stats.validation');

class StatsController {
  constructor() {
    this.statsService = new StatsService();
  }

  async getStatsByCarId(request, reply) {
    const { params } = getStatsSchema.parse({ params: request.params });
    const stats = await this.statsService.getStatsByCarId(params.carId);
    return sendResponse(reply, 200, stats, 'Stats retrieved successfully');
  }

  async createStats(request, reply) {
    const { body } = createStatsSchema.parse({ body: request.body });
    const stats = await this.statsService.createStats(body);
    return sendResponse(reply, 201, stats, 'Stats created successfully');
  }

  async updateStats(request, reply) {
    const { params, body } = updateStatsSchema.parse({
      params: request.params,
      body: request.body,
    });
    const stats = await this.statsService.updateStats(params.carId, body);
    return sendResponse(reply, 200, stats, 'Stats updated successfully');
  }

  async deleteStats(request, reply) {
    const { params } = deleteStatsSchema.parse({ params: request.params });
    await this.statsService.deleteStats(params.carId);
    return sendResponse(reply, 200, null, 'Stats deleted successfully');
  }
}

module.exports = { StatsController };
