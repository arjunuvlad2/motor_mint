// Simple in-memory storage (replace with actual database later)
const { NotFoundError, ConflictError } = require('../utils/errors');

const categories = new Map();

class CategoryRepository {
  async findMany() {
    return Array.from(categories.values());
  }

  async findById(id) {
    return categories.get(id) || null;
  }

  async findByName(name) {
    return Array.from(categories.values()).find((c) => c.name === name) || null;
  }

  async create(name) {
    const existing = await this.findByName(name);
    if (existing) {
      throw new Error('Category with this name already exists');
    }

    const category = {
      id: `cat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    categories.set(category.id, category);
    return category;
  }

  async update(id, name) {
    const category = categories.get(id);
    if (!category) {
      throw new Error('Category not found');
    }

    const existing = await this.findByName(name);
    if (existing && existing.id !== id) {
      throw new Error('Category with this name already exists');
    }

    const updated = { ...category, name, updatedAt: new Date() };
    categories.set(id, updated);
    return updated;
  }

  async delete(id) {
    if (!categories.has(id)) {
      throw new Error('Category not found');
    }
    categories.delete(id);
  }
}

module.exports = { CategoryRepository };
