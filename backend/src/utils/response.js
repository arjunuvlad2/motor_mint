function sendResponse(reply, statusCode, data, message, meta) {
  const response = {
    success: statusCode >= 200 && statusCode < 300,
    data,
    message,
    meta,
  };

  return reply.status(statusCode).send(response);
}

function sendError(reply, statusCode, message) {
  const response = {
    success: false,
    error: message,
  };

  return reply.status(statusCode).send(response);
}

module.exports = { sendResponse, sendError };

