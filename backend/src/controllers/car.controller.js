const { CarService } = require('../services/car.service');
const { sendResponse } = require('../utils/response');
const {
  createCarSchema,
  updateCarSchema,
  getCarSchema,
  getCarsSchema,
  deleteCarSchema,
} = require('../validations/car.validation');

class CarController {
  constructor() {
    this.carService = new CarService();
  }

  async getCars(request, reply) {
    const { query } = getCarsSchema.parse({ query: request.query });
    const result = await this.carService.getCars(
      {
        brand: query.brand,
        categoryId: query.categoryId,
        minYear: query.minYear,
        maxYear: query.maxYear,
        minPrice: query.minPrice,
        maxPrice: query.maxPrice,
        search: query.search,
      },
      query.page,
      query.limit
    );
    return sendResponse(reply, 200, result.cars, 'Cars retrieved successfully', result.meta);
  }

  async getCarById(request, reply) {
    const { params } = getCarSchema.parse({ params: request.params });
    const car = await this.carService.getCarById(params.id);
    return sendResponse(reply, 200, car, 'Car retrieved successfully');
  }

  async createCar(request, reply) {
    const { body } = createCarSchema.parse({ body: request.body });
    const car = await this.carService.createCar(body);
    return sendResponse(reply, 201, car, 'Car created successfully');
  }

  async updateCar(request, reply) {
    const { params, body } = updateCarSchema.parse({
      params: request.params,
      body: request.body,
    });
    const car = await this.carService.updateCar(params.id, body);
    return sendResponse(reply, 200, car, 'Car updated successfully');
  }

  async deleteCar(request, reply) {
    const { params } = deleteCarSchema.parse({ params: request.params });
    await this.carService.deleteCar(params.id);
    return sendResponse(reply, 200, null, 'Car deleted successfully');
  }
}

module.exports = { CarController };

