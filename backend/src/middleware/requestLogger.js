const { logger } = require('../utils/logger');

/**
 * Logs each incoming request (method, URL, request ID).
 * Actual response status/logging can be done in onResponse if needed.
 */
function requestLogger() {
  return async function onRequest(request, reply) {
    const requestId = request.id ?? 'unknown';
    logger.debug(
      { requestId, method: request.method, url: request.url },
      'Incoming request'
    );
  };
}

module.exports = { requestLogger };
