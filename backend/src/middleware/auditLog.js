const { logger } = require('../utils/logger');

/**
 * Audit logging for sensitive actions (e.g. admin routes).
 * Logs method, URL, and request ID for admin paths.
 */
function auditLog() {
  return async function onRequest(request, reply) {
    const path = request.url ?? request.routerPath ?? '';
    if (!path.startsWith('/api/admin')) return;

    const requestId = request.id ?? 'unknown';
    logger.info(
      {
        requestId,
        method: request.method,
        url: path,
        audit: 'admin',
      },
      'Admin request'
    );
  };
}

module.exports = { auditLog };
