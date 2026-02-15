const { NotFoundError } = require('../utils/errors');

const products = new Map();
const reviews = new Map();

class ProductRepository {
  async findMany(filters, pagination) {
    let filtered = Array.from(products.values()).map((p) => ({
      ...p,
      _id: p.id,
    }));

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description && p.description.toLowerCase().includes(searchLower) ||
        p.brand && p.brand.name && p.brand.name.toLowerCase().includes(searchLower)
      );
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter((p) => p.category === filters.category);
    }

    // Brand filter
    if (filters.brand) {
      filtered = filtered.filter((p) => 
        p.brand && p.brand.name && p.brand.name.toLowerCase().includes(filters.brand.toLowerCase())
      );
    }

    // Price range filter
    if (filters.minPrice) {
      filtered = filtered.filter((p) => p.price >= filters.minPrice);
    }
    if (filters.maxPrice) {
      filtered = filtered.filter((p) => p.price <= filters.maxPrice);
    }

    // Rating filter
    if (filters.minRating) {
      filtered = filtered.filter((p) => p.ratings >= filters.minRating);
    }

    const total = filtered.length;
    const paginated = filtered.slice(pagination.skip, pagination.skip + pagination.take);

    return { products: paginated, total };
  }

  async findAll() {
    return Array.from(products.values()).map((p) => ({
      ...p,
      _id: p.id,
    }));
  }

  async findById(id) {
    const product = products.get(id);
    if (!product) return null;

    // Get reviews for this product
    const productReviews = Array.from(reviews.values())
      .filter((r) => r.productId === id)
      .map((r) => ({
        _id: r.id,
        user: r.userId,
        name: r.userName,
        rating: r.rating,
        comment: r.comment,
        createdAt: r.createdAt,
      }));

    // Calculate average rating
    const avgRating = productReviews.length > 0
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
      : 0;

    return {
      ...product,
      _id: product.id,
      reviews: productReviews,
      numOfReviews: productReviews.length,
      ratings: avgRating,
    };
  }

  async count() {
    return products.size;
  }

  async create(data) {
    const product = {
      id: `product_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: data.name,
      description: data.description || null,
      price: data.price,
      images: data.images || [],
      category: data.category || null,
      brand: data.brand || null,
      specifications: data.specifications || [],
      stock: data.stock || 0,
      ratings: 0,
      numOfReviews: 0,
      user: data.user || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    products.set(product.id, product);
    return {
      ...product,
      _id: product.id,
    };
  }

  async update(id, data) {
    const product = products.get(id);
    if (!product) {
      throw new NotFoundError('Product not found');
    }

    const updated = {
      ...product,
      ...data,
      updatedAt: new Date(),
    };

    products.set(id, updated);
    return {
      ...updated,
      _id: updated.id,
    };
  }

  async delete(id) {
    if (!products.has(id)) {
      throw new NotFoundError('Product not found');
    }
    products.delete(id);
    
    // Delete associated reviews
    reviews.forEach((review, reviewId) => {
      if (review.productId === id) {
        reviews.delete(reviewId);
      }
    });
  }

  async addReview(productId, reviewData) {
    const product = products.get(productId);
    if (!product) {
      throw new NotFoundError('Product not found');
    }

    // Check if user already reviewed
    const existingReview = Array.from(reviews.values()).find(
      (r) => r.productId === productId && r.userId === reviewData.userId
    );

    let review;
    if (existingReview) {
      // Update existing review
      review = {
        ...existingReview,
        rating: reviewData.rating,
        comment: reviewData.comment,
        updatedAt: new Date(),
      };
      reviews.set(existingReview.id, review);
    } else {
      // Create new review
      review = {
        id: `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        productId: productId,
        userId: reviewData.userId,
        userName: reviewData.userName,
        rating: reviewData.rating,
        comment: reviewData.comment,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      reviews.set(review.id, review);
    }

    // Update product ratings
    const productReviews = Array.from(reviews.values()).filter((r) => r.productId === productId);
    const avgRating = productReviews.length > 0
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
      : 0;

    const updatedProduct = {
      ...product,
      ratings: avgRating,
      numOfReviews: productReviews.length,
      updatedAt: new Date(),
    };
    products.set(productId, updatedProduct);

    return review;
  }

  async getProductReviews(productId) {
    return Array.from(reviews.values()).filter((r) => r.productId === productId);
  }

  async deleteReview(reviewId, productId) {
    const review = reviews.get(reviewId);
    if (!review || review.productId !== productId) {
      throw new NotFoundError('Review not found');
    }

    reviews.delete(reviewId);

    // Update product ratings
    const product = products.get(productId);
    if (product) {
      const productReviews = Array.from(reviews.values()).filter((r) => r.productId === productId);
      const avgRating = productReviews.length > 0
        ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
        : 0;

      const updatedProduct = {
        ...product,
        ratings: avgRating,
        numOfReviews: productReviews.length,
        updatedAt: new Date(),
      };
      products.set(productId, updatedProduct);
    }
  }
}

module.exports = { ProductRepository };
