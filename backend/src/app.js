const Fastify = require('fastify');
const helmet = require('@fastify/helmet');
const cors = require('@fastify/cors');
const rateLimit = require('@fastify/rate-limit');
const { env } = require('./config/env');
// Redis is optional - imported but not required
const { errorHandler } = require('./middleware/errorHandler');
const { requestId } = require('./middleware/requestId');
const { requestLogger } = require('./middleware/requestLogger');
const { analyticsTracker } = require('./middleware/analyticsTracker');
const { auditLog } = require('./middleware/auditLog');
const { registerRoutes } = require('./routes');
const { logger } = require('./utils/logger');

async function buildServer() {
  const fastify = Fastify({
    logger: false, // We use pino directly
    requestIdLogLabel: 'reqId',
    disableRequestLogging: false,
  });

  // Request ID middleware
  fastify.addHook('onRequest', requestId());

  // Request logging middleware
  fastify.addHook('onRequest', requestLogger());

  // Analytics tracking middleware
  fastify.addHook('onRequest', analyticsTracker());

  // Audit logging for admin actions
  fastify.addHook('onRequest', auditLog());

  // Error handler
  fastify.setErrorHandler(errorHandler);

  // Security
  await fastify.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'https:'],
      },
    },
  });

  // CORS
  await fastify.register(cors, {
    origin: env.CORS_ORIGIN.split(','),
    credentials: true,
  });

  // Rate limiting (in-memory - Redis optional)
  await fastify.register(rateLimit, {
    max: env.RATE_LIMIT_MAX,
    timeWindow: env.RATE_LIMIT_TIME_WINDOW,
  });

  // Routes
  await fastify.register(registerRoutes);

  return fastify;
}

module.exports = { buildServer };


