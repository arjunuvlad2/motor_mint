const { NotificationService } = require('../services/notification.service');
const { sendResponse } = require('../utils/response');

class NotificationController {
  constructor() {
    this.notificationService = new NotificationService();
  }

  async getUserNotifications(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const { query } = request.query;
    const notifications = await this.notificationService.getUserNotifications(
      request.user.userId,
      query.read || false,
      query.page || 1,
      query.limit || 20
    );
    return sendResponse(reply, 200, notifications, 'Notifications retrieved successfully');
  }

  async markAsRead(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const { params } = request.params;
    await this.notificationService.markAsRead(params.id, request.user.userId);
    return sendResponse(reply, 200, null, 'Notification marked as read');
  }

  async markAllAsRead(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    await this.notificationService.markAllAsRead(request.user.userId);
    return sendResponse(reply, 200, null, 'All notifications marked as read');
  }

  async deleteNotification(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const { params } = request.params;
    await this.notificationService.deleteNotification(params.id, request.user.userId);
    return sendResponse(reply, 200, null, 'Notification deleted successfully');
  }

  async getUnreadCount(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const count = await this.notificationService.getUnreadCount(request.user.userId);
    return sendResponse(reply, 200, { count }, 'Unread count retrieved successfully');
  }
}

module.exports = { NotificationController };
