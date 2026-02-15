const { verifyAccessToken } = require('../utils/jwt');
const { UnauthorizedError, ForbiddenError } = require('../utils/errors');

/**
 * Verifies JWT from Authorization: Bearer <token> and attaches user to request.
 * Throws UnauthorizedError if missing or invalid.
 */
async function authenticate(request, reply) {
  const raw = request.headers.authorization;
  if (!raw || typeof raw !== 'string' || !raw.startsWith('Bearer ')) {
    throw new UnauthorizedError('Missing or invalid authorization header');
  }
  const token = raw.slice(7).trim();
  if (!token) {
    throw new UnauthorizedError('Missing or invalid authorization header');
  }
  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (e) {
    throw new UnauthorizedError('Invalid or expired access token');
  }
  request.user = {
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
  };
}

/**
 * Returns a preHandler that ensures request.user.role is one of the allowed roles.
 * Use after authenticate. Throws ForbiddenError if not allowed.
 */
function requireRole(...allowedRoles) {
  return async function checkRole(request, reply) {
    if (!request.user) {
      throw new UnauthorizedError('Authentication required');
    }
    const role = request.user.role;
    if (!allowedRoles.includes(role)) {
      throw new ForbiddenError(`Access denied. Required role: ${allowedRoles.join(' or ')}`);
    }
  };
}

module.exports = { authenticate, requireRole };
