const { UserRepository } = require('../repositories/user.repository');
const { hashPassword, verifyPassword } = require('../utils/password');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} = require('../utils/jwt');
const { UnauthorizedError } = require('../utils/errors');
const { redis, isRedisAvailable } = require('../config/redis');
const { env } = require('../config/env');

class AuthService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(input) {
    const hashedPassword = await hashPassword(input.password);

    const user = await this.userRepository.create({
      email: input.email,
      password: hashedPassword,
    });

    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Store refresh token in Redis (if available)
    if (isRedisAvailable()) {
      await redis.setex(
        `refresh_token:${user.id}`,
        this.getRefreshTokenTTL(),
        refreshToken
      );
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  async login(input) {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isValidPassword = await verifyPassword(user.password, input.password);
    if (!isValidPassword) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Store refresh token in Redis (if available)
    if (isRedisAvailable()) {
      await redis.setex(
        `refresh_token:${user.id}`,
        this.getRefreshTokenTTL(),
        refreshToken
      );
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(refreshToken) {
    const payload = verifyRefreshToken(refreshToken);

    // Verify token exists in Redis (if available)
    if (isRedisAvailable()) {
      const storedToken = await redis.get(`refresh_token:${payload.userId}`);
      if (!storedToken || storedToken !== refreshToken) {
        throw new UnauthorizedError('Invalid refresh token');
      }
    }

    const newPayload = {
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    };

    const newAccessToken = generateAccessToken(newPayload);
    const newRefreshToken = generateRefreshToken(newPayload);

    // Update refresh token in Redis (if available)
    if (isRedisAvailable()) {
      await redis.setex(
        `refresh_token:${payload.userId}`,
        this.getRefreshTokenTTL(),
        newRefreshToken
      );
    }

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  async logout(userId) {
    if (isRedisAvailable()) {
      await redis.del(`refresh_token:${userId}`);
    }
  }

  getRefreshTokenTTL() {
    // Parse JWT_REFRESH_EXPIRES_IN (e.g., "7d" = 7 days)
    const expiresIn = env.JWT_REFRESH_EXPIRES_IN;
    if (expiresIn.endsWith('d')) {
      return parseInt(expiresIn) * 24 * 60 * 60;
    }
    if (expiresIn.endsWith('h')) {
      return parseInt(expiresIn) * 60 * 60;
    }
    if (expiresIn.endsWith('m')) {
      return parseInt(expiresIn) * 60;
    }
    return 7 * 24 * 60 * 60; // Default 7 days
  }
}

module.exports = { AuthService };

