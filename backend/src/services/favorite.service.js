const { FavoriteRepository } = require('../repositories/favorite.repository');
const { NotFoundError } = require('../utils/errors');

class FavoriteService {
  constructor() {
    this.favoriteRepository = new FavoriteRepository();
  }

  async getUserFavorites(userId) {
    return this.favoriteRepository.findUserFavorites(userId);
  }

  async addFavorite(userId, carId) {
    await this.favoriteRepository.create(userId, carId);
    return { message: 'Car added to favorites' };
  }

  async removeFavorite(userId, carId) {
    await this.favoriteRepository.delete(userId, carId);
    return { message: 'Car removed from favorites' };
  }
}

module.exports = { FavoriteService };

