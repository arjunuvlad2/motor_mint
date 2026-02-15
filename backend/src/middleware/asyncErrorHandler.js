/**
 * Wraps async route handlers so thrown errors and rejected promises
 * are propagated to Fastify's error handler.
 */
function asyncErrorHandler(fn) {
  return (request, reply) => {
    return Promise.resolve(fn(request, reply)).catch((err) => {
      throw err;
    });
  };
}

module.exports = asyncErrorHandler;
