const { UserRepository } = require('../repositories/user.repository');
const { CarRepository } = require('../repositories/car.repository');
const { ReviewRepository } = require('../repositories/review.repository');
const { FavoriteRepository } = require('../repositories/favorite.repository');
const { NotFoundError, BadRequestError } = require('../utils/errors');

class AdminService {
  constructor() {
    this.userRepository = new UserRepository();
    this.carRepository = new CarRepository();
    this.reviewRepository = new ReviewRepository();
    this.favoriteRepository = new FavoriteRepository();
  }

  async getAllUsers(page, limit) {
    // For in-memory implementation, we'll need to add this to UserRepository
    // For now, returning a placeholder
    return {
      users: [],
      total: 0,
      page: page,
      limit: limit,
    };
  }

  async updateUserRole(userId, role) {
    if (!['USER', 'ADMIN'].includes(role)) {
      throw new BadRequestError('Invalid role');
    }

    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    return this.userRepository.update(userId, { role });
  }

  async deleteUser(userId) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    // In a real app, you might want to soft delete or handle related data
    // For now, we'll just throw an error as deletion is complex
    throw new BadRequestError('User deletion not implemented in in-memory storage');
  }

  async getSystemStats() {
    // Get counts from all repositories
    return {
      totalUsers: 0, // Would need repository method
      totalCars: 0, // Would need repository method
      totalReviews: 0, // Would need repository method
      totalFavorites: 0, // Would need repository method
      timestamp: new Date().toISOString(),
    };
  }

  async exportData(type) {
    switch (type) {
      case 'cars':
        // Would export cars data
        return { message: 'Export functionality would be implemented here', type: 'cars' };
      case 'users':
        return { message: 'Export functionality would be implemented here', type: 'users' };
      default:
        throw new BadRequestError('Invalid export type');
    }
  }
}

module.exports = { AdminService };
