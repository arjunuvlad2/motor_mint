const { ReviewRepository } = require('../repositories/review.repository');
const { getPagination, getPaginationMeta } = require('../utils/pagination');
const { NotFoundError, ForbiddenError } = require('../utils/errors');

class ReviewService {
  constructor() {
    this.reviewRepository = new ReviewRepository();
  }

  async getReviews(carId, page, limit) {
    const pagination = getPagination({ page, limit });
    const { reviews, total } = await this.reviewRepository.findMany(carId, pagination);
    const meta = getPaginationMeta(total, pagination.page, pagination.limit);

    return { reviews, meta };
  }

  async getReviewById(id) {
    const review = await this.reviewRepository.findById(id);
    if (!review) {
      throw new NotFoundError('Review not found');
    }
    return review;
  }

  async createReview(data) {
    return this.reviewRepository.create(data);
  }

  async updateReview(id, data, userId) {
    const review = await this.reviewRepository.findById(id);
    if (!review) {
      throw new NotFoundError('Review not found');
    }

    if (review.userId !== userId) {
      throw new ForbiddenError('You can only update your own reviews');
    }

    return this.reviewRepository.update(id, data);
  }

  async deleteReview(id, userId) {
    const review = await this.reviewRepository.findById(id);
    if (!review) {
      throw new NotFoundError('Review not found');
    }

    if (review.userId !== userId) {
      throw new ForbiddenError('You can only delete your own reviews');
    }

    await this.reviewRepository.delete(id);
  }
}

module.exports = { ReviewService };
