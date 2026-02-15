const { z } = require('zod');

const createReviewSchema = z.object({
  body: z.object({
    carId: z.string().uuid('Invalid car ID'),
    rating: z.number().int().min(1).max(5),
    comment: z.string().max(1000).optional(),
  }),
});

const updateReviewSchema = z.object({
  body: z.object({
    rating: z.number().int().min(1).max(5).optional(),
    comment: z.string().max(1000).optional(),
  }),
  params: z.object({
    id: z.string().uuid('Invalid review ID'),
  }),
});

const getReviewSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid review ID'),
  }),
});

const getReviewsSchema = z.object({
  query: z.object({
    carId: z.string().uuid().optional(),
    page: z.string().transform(Number).optional(),
    limit: z.string().transform(Number).optional(),
  }),
});

const deleteReviewSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid review ID'),
  }),
});

module.exports = {
  createReviewSchema,
  updateReviewSchema,
  getReviewSchema,
  getReviewsSchema,
  deleteReviewSchema,
};
