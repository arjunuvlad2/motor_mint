const {
  getAllProducts,
  getProducts,
  getProductDetails,
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getProductReviews,
  deleteReview,
} = require('../controllers/product.controller');
const { authenticate, requireRole } = require('../middleware/auth');

async function productRoutes(fastify) {
  // Public routes
  fastify.get('/', getAllProducts);
  fastify.get('/all', getProducts);
  fastify.get('/:id', getProductDetails);

  // Review routes (authenticated)
  fastify.post(
    '/review',
    { preHandler: authenticate },
    createProductReview
  );
  fastify.get('/reviews', getProductReviews);
  fastify.delete(
    '/review',
    { preHandler: authenticate },
    deleteReview
  );

  // Admin routes
  fastify.get(
    '/admin/all',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    getAdminProducts
  );
  fastify.post(
    '/admin/create',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    createProduct
  );
  fastify.put(
    '/admin/:id',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    updateProduct
  );
  fastify.delete(
    '/admin/:id',
    { preHandler: [authenticate, requireRole('ADMIN')] },
    deleteProduct
  );
}

module.exports = { productRoutes };
