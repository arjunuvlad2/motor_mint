const { AuthService } = require('../services/auth.service');
const { sendResponse } = require('../utils/response');
const { registerSchema, loginSchema, refreshTokenSchema } = require('../validations/auth.validation');

class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  async register(request, reply) {
    const { body } = registerSchema.parse({ body: request.body });
    const result = await this.authService.register(body);
    return sendResponse(reply, 201, result, 'User registered successfully');
  }

  async login(request, reply) {
    const { body } = loginSchema.parse({ body: request.body });
    const result = await this.authService.login(body);
    return sendResponse(reply, 200, result, 'Login successful');
  }

  async refreshToken(request, reply) {
    const { body } = refreshTokenSchema.parse({ body: request.body });
    const result = await this.authService.refreshToken(body.refreshToken);
    return sendResponse(reply, 200, result, 'Token refreshed successfully');
  }

  async logout(request, reply) {
    if (!request.user) {
      return sendResponse(reply, 401, null, 'Unauthorized');
    }

    await this.authService.logout(request.user.userId);
    return sendResponse(reply, 200, null, 'Logged out successfully');
  }
}

module.exports = { AuthController };

