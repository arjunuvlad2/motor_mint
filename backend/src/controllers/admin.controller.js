const { AdminService } = require('../services/admin.service');
const { sendResponse } = require('../utils/response');

class AdminController {
  constructor() {
    this.adminService = new AdminService();
  }

  async getAllUsers(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const { query } = request.query;
    const users = await this.adminService.getAllUsers(query.page || 1, query.limit || 20);
    return sendResponse(reply, 200, users, 'Users retrieved successfully');
  }

  async updateUserRole(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const { params, body } = request;
    const user = await this.adminService.updateUserRole(params.userId, body.role);
    return sendResponse(reply, 200, user, 'User role updated successfully');
  }

  async deleteUser(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const { params } = request.params;
    await this.adminService.deleteUser(params.userId);
    return sendResponse(reply, 200, null, 'User deleted successfully');
  }

  async getSystemStats(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const stats = await this.adminService.getSystemStats();
    return sendResponse(reply, 200, stats, 'System stats retrieved successfully');
  }

  async exportData(request, reply) {
    if (!request.user || request.user.role !== 'ADMIN') {
      return sendResponse(reply, 403, null, 'Admin access required');
    }

    const { query } = request.query;
    const data = await this.adminService.exportData(query.type || 'cars');
    return sendResponse(reply, 200, data, 'Data exported successfully');
  }
}

module.exports = { AdminController };
