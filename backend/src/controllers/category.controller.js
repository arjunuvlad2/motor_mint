const { CategoryService } = require('../services/category.service');
const { sendResponse } = require('../utils/response');
const {
  createCategorySchema,
  updateCategorySchema,
  getCategorySchema,
  deleteCategorySchema,
} = require('../validations/category.validation');

class CategoryController {
  constructor() {
    this.categoryService = new CategoryService();
  }

  async getCategories(request, reply) {
    const categories = await this.categoryService.getCategories();
    return sendResponse(reply, 200, categories, 'Categories retrieved successfully');
  }

  async getCategoryById(request, reply) {
    const { params } = getCategorySchema.parse({ params: request.params });
    const category = await this.categoryService.getCategoryById(params.id);
    return sendResponse(reply, 200, category, 'Category retrieved successfully');
  }

  async createCategory(request, reply) {
    const { body } = createCategorySchema.parse({ body: request.body });
    const category = await this.categoryService.createCategory(body.name);
    return sendResponse(reply, 201, category, 'Category created successfully');
  }

  async updateCategory(request, reply) {
    const { params, body } = updateCategorySchema.parse({
      params: request.params,
      body: request.body,
    });
    const category = await this.categoryService.updateCategory(params.id, body.name);
    return sendResponse(reply, 200, category, 'Category updated successfully');
  }

  async deleteCategory(request, reply) {
    const { params } = deleteCategorySchema.parse({ params: request.params });
    await this.categoryService.deleteCategory(params.id);
    return sendResponse(reply, 200, null, 'Category deleted successfully');
  }
}

module.exports = { CategoryController };

