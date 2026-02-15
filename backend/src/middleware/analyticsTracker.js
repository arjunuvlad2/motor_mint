/**
 * Analytics tracking hook.
 * Attaches request start time and minimal context for analytics.
 * Actual tracking (e.g. car views, search) is done in dedicated services.
 */
function analyticsTracker() {
  return async function onRequest(request, reply) {
    request.analytics = {
      startTime: Date.now(),
      path: request.url,
      method: request.method,
    };
  };
}

module.exports = { analyticsTracker };
