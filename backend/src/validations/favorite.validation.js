const { z } = require('zod');

const addFavoriteSchema = z.object({
  body: z.object({
    carId: z.string().uuid('Invalid car ID'),
  }),
});

const removeFavoriteSchema = z.object({
  params: z.object({
    carId: z.string().uuid('Invalid car ID'),
  }),
});

module.exports = {
  addFavoriteSchema,
  removeFavoriteSchema,
};

