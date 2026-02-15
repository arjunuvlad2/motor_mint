const carViews = new Map();
const searchHistory = new Map();
const userActivity = new Map();

class AnalyticsRepository {
  getDashboardStats() {
    const totalCarViews = Array.from(carViews.values()).reduce((sum, views) => sum + views, 0);
    const totalSearches = Array.from(searchHistory.values()).length;
    const uniqueViewers = new Set(Array.from(carViews.keys()).map((key) => key.split(':')[1])).size;

    return {
      totalCarViews,
      totalSearches,
      uniqueViewers,
      timestamp: new Date().toISOString(),
    };
  }

  getCarViews(carId) {
    const views = [];
    carViews.forEach((count, key) => {
      if (key.startsWith(`car:${carId}:`)) {
        const userId = key.split(':')[2];
        views.push({ userId, views: count });
      }
    });

    return {
      carId,
      totalViews: views.reduce((sum, v) => sum + v.views, 0),
      views,
    };
  }

  getUserActivity(userId, days) {
    const activities = userActivity.get(userId) || [];
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return activities.filter((activity) => new Date(activity.timestamp) >= cutoffDate);
  }

  getPopularCars(limit) {
    const carViewCounts = new Map();

    carViews.forEach((count, key) => {
      const carId = key.split(':')[1];
      const current = carViewCounts.get(carId) || 0;
      carViewCounts.set(carId, current + count);
    });

    const popular = Array.from(carViewCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([carId, views]) => ({ carId, views }));

    return popular;
  }

  trackCarView(carId, userId) {
    const key = `car:${carId}:${userId || 'anonymous'}`;
    const current = carViews.get(key) || 0;
    carViews.set(key, current + 1);
  }

  trackSearch(query, userId) {
    const timestamp = new Date().toISOString();
    const key = `${timestamp}:${userId || 'anonymous'}`;
    searchHistory.set(key, { query, userId, timestamp });
  }
}

module.exports = { AnalyticsRepository };
