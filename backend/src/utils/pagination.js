function getPagination(params) {
  const page = Math.max(1, params.page || 1);
  const limit = Math.min(100, Math.max(1, params.limit || 10));

  return {
    skip: (page - 1) * limit,
    take: limit,
    page,
    limit,
  };
}

function getPaginationMeta(total, page, limit) {
  return {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

module.exports = {
  getPagination,
  getPaginationMeta,
};

