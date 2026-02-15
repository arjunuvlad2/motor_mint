const { z } = require('zod');

const searchSchema = z.object({
  query: z.object({
    q: z.string().min(1, 'Search query is required'),
    page: z.string().transform(Number).optional(),
    limit: z.string().transform(Number).optional(),
    filters: z.string().transform((val) => {
      try {
        return val ? JSON.parse(val) : {};
      } catch {
        return {};
      }
    }).optional(),
  }),
});

module.exports = {
  searchSchema,
};
