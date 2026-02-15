const { FavoriteService } = require('../services/favorite.service');
const { sendResponse } = require('../utils/response');
const { addFavoriteSchema, removeFavoriteSchema } = require('../validations/favorite.validation');

class FavoriteController {
  constructor() {
    this.favoriteService = new FavoriteService();
  }

  async getUserFavorites(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const favorites = await this.favoriteService.getUserFavorites(request.user.userId);
    return sendResponse(reply, 200, favorites, 'Favorites retrieved successfully');
  }

  async addFavorite(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const { body } = addFavoriteSchema.parse({ body: request.body });
    const result = await this.favoriteService.addFavorite(request.user.userId, body.carId);
    return sendResponse(reply, 201, result, 'Car added to favorites');
  }

  async removeFavorite(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const { params } = removeFavoriteSchema.parse({ params: request.params });
    const result = await this.favoriteService.removeFavorite(request.user.userId, params.carId);
    return sendResponse(reply, 200, result, 'Car removed from favorites');
  }
}

module.exports = { FavoriteController };

