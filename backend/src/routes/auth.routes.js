const { AuthController } = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth');

async function authRoutes(fastify) {
  const controller = new AuthController();

  fastify.post('/register', controller.register.bind(controller));
  fastify.post('/login', controller.login.bind(controller));
  fastify.post('/refresh', controller.refreshToken.bind(controller));
  fastify.post('/logout', { preHandler: authenticate }, controller.logout.bind(controller));
}

module.exports = { authRoutes };

