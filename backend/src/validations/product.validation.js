const { z } = require('zod');

const getAllProductsSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    category: z.string().optional(),
    brand: z.string().optional(),
    minPrice: z.string().transform(Number).optional(),
    maxPrice: z.string().transform(Number).optional(),
    minRating: z.string().transform(Number).optional(),
    page: z.string().transform(Number).optional(),
    limit: z.string().transform(Number).optional(),
  }),
});

const getProductSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Product ID is required'),
  }),
});

const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Product name is required'),
    description: z.string().optional(),
    price: z.number().positive('Price must be positive'),
    images: z.union([z.string(), z.array(z.string())]).optional(),
    category: z.string().optional(),
    brand: z.object({
      name: z.string(),
      logo: z.object({
        public_id: z.string().optional(),
        url: z.string().optional(),
      }).optional(),
    }).optional(),
    brandname: z.string().optional(),
    specifications: z.array(z.union([z.string(), z.any()])).optional(),
    stock: z.number().int().min(0).optional(),
  }),
});

const updateProductSchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    price: z.number().positive().optional(),
    images: z.union([z.string(), z.array(z.string())]).optional(),
    category: z.string().optional(),
    brand: z.object({
      name: z.string(),
      logo: z.object({
        public_id: z.string().optional(),
        url: z.string().optional(),
      }).optional(),
    }).optional(),
    brandname: z.string().optional(),
    logo: z.string().optional(),
    specifications: z.array(z.union([z.string(), z.any()])).optional(),
    stock: z.number().int().min(0).optional(),
  }),
  params: z.object({
    id: z.string().min(1, 'Product ID is required'),
  }),
});

const deleteProductSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Product ID is required'),
  }),
});

const createReviewSchema = z.object({
  body: z.object({
    productId: z.string().min(1, 'Product ID is required'),
    rating: z.number().int().min(1).max(5),
    comment: z.string().optional(),
  }),
});

const getProductReviewsSchema = z.object({
  query: z.object({
    id: z.string().min(1, 'Product ID is required'),
  }),
});

const deleteReviewSchema = z.object({
  query: z.object({
    id: z.string().min(1, 'Review ID is required'),
    productId: z.string().min(1, 'Product ID is required'),
  }),
});

module.exports = {
  getAllProductsSchema,
  getProductSchema,
  createProductSchema,
  updateProductSchema,
  deleteProductSchema,
  createReviewSchema,
  getProductReviewsSchema,
  deleteReviewSchema,
};
