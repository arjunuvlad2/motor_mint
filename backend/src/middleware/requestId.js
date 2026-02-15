const crypto = require('crypto');

/**
 * Assigns a unique request ID to each request.
 * Uses X-Request-Id header if present, otherwise generates a UUID.
 * Used for logging and tracing.
 */
function requestId() {
  return async function onRequest(request, reply) {
    const header = request.headers['x-request-id'];
    request.id = header && typeof header === 'string' ? header : crypto.randomUUID();
  };
}

module.exports = { requestId };
