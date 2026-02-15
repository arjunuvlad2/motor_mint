const { ReviewService } = require('../services/review.service');
const { sendResponse } = require('../utils/response');
const {
  createReviewSchema,
  updateReviewSchema,
  getReviewSchema,
  getReviewsSchema,
  deleteReviewSchema,
} = require('../validations/review.validation');

class ReviewController {
  constructor() {
    this.reviewService = new ReviewService();
  }

  async getReviews(request, reply) {
    const { query } = getReviewsSchema.parse({ query: request.query });
    const result = await this.reviewService.getReviews(query.carId, query.page, query.limit);
    return sendResponse(reply, 200, result.reviews, 'Reviews retrieved successfully', result.meta);
  }

  async getReviewById(request, reply) {
    const { params } = getReviewSchema.parse({ params: request.params });
    const review = await this.reviewService.getReviewById(params.id);
    return sendResponse(reply, 200, review, 'Review retrieved successfully');
  }

  async createReview(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const { body } = createReviewSchema.parse({ body: request.body });
    const review = await this.reviewService.createReview({
      ...body,
      userId: request.user.userId,
    });
    return sendResponse(reply, 201, review, 'Review created successfully');
  }

  async updateReview(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const { params, body } = updateReviewSchema.parse({
      params: request.params,
      body: request.body,
    });
    const review = await this.reviewService.updateReview(params.id, body, request.user.userId);
    return sendResponse(reply, 200, review, 'Review updated successfully');
  }

  async deleteReview(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    const { params } = deleteReviewSchema.parse({ params: request.params });
    await this.reviewService.deleteReview(params.id, request.user.userId);
    return sendResponse(reply, 200, null, 'Review deleted successfully');
  }
}

module.exports = { ReviewController };
