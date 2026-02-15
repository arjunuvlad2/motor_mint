// Simple in-memory storage (replace with actual database later)
const { NotFoundError, ConflictError } = require('../utils/errors');

const users = new Map();

class UserRepository {
  async findByEmail(email) {
    const user = Array.from(users.values()).find((u) => u.email === email);
    return user || null;
  }

  async findById(id) {
    return users.get(id) || null;
  }

  async create(data) {
    const existing = await this.findByEmail(data.email);
    if (existing) {
      throw new ConflictError('User with this email already exists');
    }

    const user = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      email: data.email,
      password: data.password,
      role: data.role || 'USER',
      createdAt: new Date(),
    };
    users.set(user.id, user);
    return user;
  }

  async update(id, data) {
    const user = users.get(id);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    const updated = { ...user, ...data };
    users.set(id, updated);
    return updated;
  }
}

module.exports = { UserRepository };
