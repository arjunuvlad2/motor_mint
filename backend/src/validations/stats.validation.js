const { z } = require('zod');

const createStatsSchema = z.object({
  body: z.object({
    carId: z.string().uuid('Invalid car ID'),
    horsepower: z.number().int().positive().optional(),
    torque: z.number().int().positive().optional(),
    zeroTo100: z.number().positive().optional(),
    topSpeed: z.number().int().positive().optional(),
    batteryRange: z.number().int().positive().optional(),
  }),
});

const updateStatsSchema = z.object({
  body: z.object({
    horsepower: z.number().int().positive().optional(),
    torque: z.number().int().positive().optional(),
    zeroTo100: z.number().positive().optional(),
    topSpeed: z.number().int().positive().optional(),
    batteryRange: z.number().int().positive().optional(),
  }),
  params: z.object({
    carId: z.string().uuid('Invalid car ID'),
  }),
});

const getStatsSchema = z.object({
  params: z.object({
    carId: z.string().uuid('Invalid car ID'),
  }),
});

const deleteStatsSchema = z.object({
  params: z.object({
    carId: z.string().uuid('Invalid car ID'),
  }),
});

module.exports = {
  createStatsSchema,
  updateStatsSchema,
  getStatsSchema,
  deleteStatsSchema,
};

