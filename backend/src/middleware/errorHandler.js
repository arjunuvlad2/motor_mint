const { logger } = require('../utils/logger');
const { env } = require('../config/env');

/**
 * Central Fastify error handler.
 * Handles validation errors, custom app errors (statusCode), and generic errors.
 */
function errorHandler(error, request, reply) {
  const requestId = request?.id ?? 'unknown';

  // Fastify validation errors (e.g. from schema validation)
  if (error.validation) {
    const message = error.validation.map((e) => e.message).join('; ');
    logger.warn({ requestId, err: error }, 'Validation error');
    return reply.status(400).send({
      success: false,
      error: message,
      details: error.validation,
    });
  }

  // Custom app errors with statusCode (e.g. NotFoundError, UnauthorizedError)
  const statusCode = error.statusCode ?? error.status;
  if (typeof statusCode === 'number' && statusCode >= 400 && statusCode < 600) {
    logger.warn({ requestId, statusCode, err: error }, error.message);
    return reply.status(statusCode).send({
      success: false,
      error: error.message ?? 'Request failed',
    });
  }

  // JWT / auth-related errors
  if (error.message?.includes('token') || error.code === 'FST_JWT_AUTHORIZATION_TOKEN_INVALID') {
    logger.warn({ requestId, err: error }, 'Auth error');
    return reply.status(401).send({
      success: false,
      error: error.message ?? 'Invalid or expired token',
    });
  }

  // Generic server error
  logger.error({ requestId, err: error }, 'Unhandled error');
  const isDev = env.NODE_ENV === 'development';
  return reply.status(error.statusCode ?? error.status ?? 500).send({
    success: false,
    error: isDev ? (error.message ?? 'Internal server error') : 'Internal server error',
    ...(isDev && error.stack && { stack: error.stack }),
  });
}

module.exports = { errorHandler };
