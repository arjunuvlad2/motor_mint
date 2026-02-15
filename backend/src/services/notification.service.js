const { NotificationRepository } = require('../repositories/notification.repository');

class NotificationService {
  constructor() {
    this.notificationRepository = new NotificationRepository();
  }

  async getUserNotifications(userId, readOnly, page, limit) {
    return this.notificationRepository.findByUser(userId, readOnly, page, limit);
  }

  async markAsRead(id, userId) {
    return this.notificationRepository.markAsRead(id, userId);
  }

  async markAllAsRead(userId) {
    return this.notificationRepository.markAllAsRead(userId);
  }

  async deleteNotification(id, userId) {
    return this.notificationRepository.delete(id, userId);
  }

  async getUnreadCount(userId) {
    return this.notificationRepository.getUnreadCount(userId);
  }

  async createNotification(userId, type, message, data) {
    return this.notificationRepository.create({
      userId,
      type,
      message,
      data: data || null,
    });
  }
}

module.exports = { NotificationService };
