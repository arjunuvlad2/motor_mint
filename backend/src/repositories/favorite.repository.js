// Simple in-memory storage (replace with actual database later)
const { NotFoundError, ConflictError } = require('../utils/errors');

const favorites = new Map();
const cars = new Map(); // Reference to cars

class FavoriteRepository {
  async findUserFavorites(userId) {
    const userFavorites = Array.from(favorites.values()).filter((f) => f.userId === userId);
    
    return userFavorites
      .map((fav) => {
        const car = cars.get(fav.carId);
        if (!car) return null;
        return { ...fav, car };
      })
      .filter((f) => f !== null);
  }

  async findByUserAndCar(userId, carId) {
    return (
      Array.from(favorites.values()).find(
        (f) => f.userId === userId && f.carId === carId
      ) || null
    );
  }

  async create(userId, carId) {
    const existing = await this.findByUserAndCar(userId, carId);
    if (existing) {
      throw new Error('Car is already in favorites');
    }

    const favorite = {
      id: `fav_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      carId,
      createdAt: new Date(),
    };
    favorites.set(favorite.id, favorite);
    return favorite;
  }

  async delete(userId, carId) {
    const favorite = await this.findByUserAndCar(userId, carId);
    if (!favorite) {
      throw new Error('Favorite not found');
    }
    favorites.delete(favorite.id);
  }
}

module.exports = { FavoriteRepository };
