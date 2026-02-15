const { NotFoundError } = require('../utils/errors');

const reviews = new Map();

class ReviewRepository {
  async findMany(carId, pagination) {
    let filtered = Array.from(reviews.values());

    if (carId) {
      filtered = filtered.filter((r) => r.carId === carId);
    }

    const total = filtered.length;
    const paginated = filtered
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(pagination.skip, pagination.skip + pagination.take);

    return { reviews: paginated, total };
  }

  async findById(id) {
    return reviews.get(id) || null;
  }

  async create(data) {
    const review = {
      id: `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      carId: data.carId,
      userId: data.userId,
      rating: data.rating,
      comment: data.comment || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    reviews.set(review.id, review);
    return review;
  }

  async update(id, data) {
    const review = reviews.get(id);
    if (!review) {
      throw new NotFoundError('Review not found');
    }

    const updated = {
      ...review,
      ...data,
      updatedAt: new Date(),
    };

    reviews.set(id, updated);
    return updated;
  }

  async delete(id) {
    if (!reviews.has(id)) {
      throw new NotFoundError('Review not found');
    }
    reviews.delete(id);
  }
}

module.exports = { ReviewRepository };
