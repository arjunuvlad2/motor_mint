class SearchFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  search() {
    const keyword = this.queryString.search
      ? {
          $or: [
            { name: { $regex: this.queryString.search, $options: 'i' } },
            { description: { $regex: this.queryString.search, $options: 'i' } },
          ],
        }
      : {};

    // For in-memory, we'll filter the results instead
    if (this.queryString.search) {
      const searchLower = this.queryString.search.toLowerCase();
      this.query = this.query.filter((item) => {
        return (
          (item.name && item.name.toLowerCase().includes(searchLower)) ||
          (item.description && item.description.toLowerCase().includes(searchLower))
        );
      });
    }

    return this;
  }

  filter() {
    const queryCopy = { ...this.queryString };

    // Remove fields for pagination
    const removeFields = ['search', 'page', 'limit'];
    removeFields.forEach((key) => delete queryCopy[key]);

    // For in-memory, apply filters
    if (queryCopy.category) {
      this.query = this.query.filter((item) => item.category === queryCopy.category);
    }

    if (queryCopy.brand) {
      this.query = this.query.filter(
        (item) => item.brand && item.brand.name && item.brand.name.toLowerCase().includes(queryCopy.brand.toLowerCase())
      );
    }

    if (queryCopy.minPrice) {
      this.query = this.query.filter((item) => item.price >= Number(queryCopy.minPrice));
    }

    if (queryCopy.maxPrice) {
      this.query = this.query.filter((item) => item.price <= Number(queryCopy.maxPrice));
    }

    if (queryCopy.minRating) {
      this.query = this.query.filter((item) => item.ratings >= Number(queryCopy.minRating));
    }

    return this;
  }

  pagination(resultPerPage) {
    const currentPage = Number(this.queryString.page) || 1;
    const skip = resultPerPage * (currentPage - 1);

    // For in-memory, slice the array
    this.query = this.query.slice(skip, skip + resultPerPage);

    return this;
  }
}

module.exports = SearchFeatures;
