const { ProductRepository } = require('../repositories/product.repository');
const { getPagination, getPaginationMeta } = require('../utils/pagination');
const { NotFoundError } = require('../utils/errors');
const SearchFeatures = require('../utils/searchFeatures');

class ProductService {
  constructor() {
    this.productRepository = new ProductRepository();
  }

  async getAllProducts(filters, page, limit) {
    const resultPerPage = limit || 12;
    const productsCount = await this.productRepository.count();

    // Get all products first
    let allProducts = await this.productRepository.findAll();

    // Apply SearchFeatures pattern
    const searchFeature = new SearchFeatures(allProducts, filters);
    searchFeature.search().filter();

    let filteredProducts = searchFeature.query;
    let filteredProductsCount = filteredProducts.length;

    // Apply pagination
    const paginationFilters = { ...filters, page: page || 1 };
    searchFeature.queryString = paginationFilters;
    searchFeature.pagination(resultPerPage);

    const products = searchFeature.query;

    return {
      products,
      productsCount,
      resultPerPage,
      filteredProductsCount,
    };
  }

  async getProducts() {
    const products = await this.productRepository.findAll();
    return { products };
  }

  async getProductDetails(id) {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new NotFoundError('Product not found');
    }
    return product;
  }

  async getAdminProducts() {
    const products = await this.productRepository.findAll();
    return { products };
  }

  async createProduct(data) {
    // Process images
    let images = [];
    if (typeof data.images === 'string') {
      images.push(data.images);
    } else if (Array.isArray(data.images)) {
      images = data.images;
    }

    // Process specifications
    let specifications = [];
    if (data.specifications) {
      if (Array.isArray(data.specifications)) {
        specifications = data.specifications.map((s) => {
          if (typeof s === 'string') {
            try {
              return JSON.parse(s);
            } catch {
              return s;
            }
          }
          return s;
        });
      }
    }

    const productData = {
      name: data.name,
      description: data.description,
      price: data.price,
      images: images,
      category: data.category,
      brand: data.brand,
      specifications: specifications,
      stock: data.stock,
      user: data.user,
    };

    return await this.productRepository.create(productData);
  }

  async updateProduct(id, data) {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new NotFoundError('Product not found');
    }

    // Process images if provided
    if (data.images !== undefined) {
      let images = [];
      if (typeof data.images === 'string') {
        images.push(data.images);
      } else if (Array.isArray(data.images)) {
        images = data.images;
      }
      data.images = images;
    }

    // Process brand if provided
    if (data.brandname) {
      data.brand = {
        name: data.brandname,
        logo: data.logo || null,
      };
    }

    // Process specifications if provided
    if (data.specifications) {
      let specifications = [];
      if (Array.isArray(data.specifications)) {
        specifications = data.specifications.map((s) => {
          if (typeof s === 'string') {
            try {
              return JSON.parse(s);
            } catch {
              return s;
            }
          }
          return s;
        });
      }
      data.specifications = specifications;
    }

    return await this.productRepository.update(id, data);
  }

  async deleteProduct(id) {
    await this.productRepository.delete(id);
  }

  async createProductReview(productId, reviewData) {
    return await this.productRepository.addReview(productId, reviewData);
  }

  async getProductReviews(productId) {
    const product = await this.productRepository.findById(productId);
    if (!product) {
      throw new NotFoundError('Product not found');
    }
    return product.reviews || [];
  }

  async deleteReview(reviewId, productId) {
    await this.productRepository.deleteReview(reviewId, productId);
  }
}

module.exports = { ProductService };
