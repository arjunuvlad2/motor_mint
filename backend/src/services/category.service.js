const { CategoryRepository } = require('../repositories/category.repository');
const { getCache, setCache, deleteCache } = require('../utils/cache');
const { NotFoundError } = require('../utils/errors');

class CategoryService {
  constructor() {
    this.categoryRepository = new CategoryRepository();
  }

  async getCategories() {
    const cacheKey = 'categories:all';
    const cached = await getCache(cacheKey);
    if (cached) {
      return cached;
    }

    const categories = await this.categoryRepository.findMany();
    await setCache(cacheKey, categories, 1800); // 30 minutes

    return categories;
  }

  async getCategoryById(id) {
    const category = await this.categoryRepository.findById(id);
    if (!category) {
      throw new NotFoundError('Category not found');
    }

    return category;
  }

  async createCategory(name) {
    const category = await this.categoryRepository.create(name);

    // Invalidate cache
    await deleteCache('categories:all');

    return category;
  }

  async updateCategory(id, name) {
    const category = await this.categoryRepository.update(id, name);

    // Invalidate cache
    await deleteCache('categories:all');

    return category;
  }

  async deleteCategory(id) {
    await this.categoryRepository.delete(id);

    // Invalidate cache
    await deleteCache('categories:all');
  }
}

module.exports = { CategoryService };

