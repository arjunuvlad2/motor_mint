const notifications = new Map();

class NotificationRepository {
  findByUser(userId, readOnly, page, limit) {
    let userNotifications = Array.from(notifications.values()).filter(
      (n) => n.userId === userId
    );

    if (readOnly !== undefined && readOnly !== null) {
      userNotifications = userNotifications.filter((n) => n.read === readOnly);
    }

    const skip = (page - 1) * limit;
    const paginated = userNotifications
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(skip, skip + limit);

    return {
      notifications: paginated,
      total: userNotifications.length,
      page: page,
      limit: limit,
    };
  }

  create(data) {
    const notification = {
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: data.userId,
      type: data.type,
      message: data.message,
      data: data.data,
      read: false,
      createdAt: new Date(),
    };

    notifications.set(notification.id, notification);
    return notification;
  }

  markAsRead(id, userId) {
    const notification = notifications.get(id);
    if (!notification || notification.userId !== userId) {
      return null;
    }

    notification.read = true;
    notification.readAt = new Date();
    notifications.set(id, notification);
    return notification;
  }

  markAllAsRead(userId) {
    let count = 0;
    notifications.forEach((notification) => {
      if (notification.userId === userId && !notification.read) {
        notification.read = true;
        notification.readAt = new Date();
        notifications.set(notification.id, notification);
        count++;
      }
    });
    return count;
  }

  delete(id, userId) {
    const notification = notifications.get(id);
    if (!notification || notification.userId !== userId) {
      return false;
    }

    notifications.delete(id);
    return true;
  }

  getUnreadCount(userId) {
    let count = 0;
    notifications.forEach((notification) => {
      if (notification.userId === userId && !notification.read) {
        count++;
      }
    });
    return count;
  }
}

module.exports = { NotificationRepository };
