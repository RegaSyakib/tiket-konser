const { z } = require('zod');
const { getAllCities, createCity } = require('../../../services/city.service');
const { authenticateRequest, authorizeRoles } = require('../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../lib/response');

const citySchema = z.object({
  name: z.string().min(2, 'City name is required'),
  province: z.string().min(2, 'Province name is required'),
});

export async function GET() {
  try {
    const cities = await getAllCities();
    return successResponse(cities, 'Cities retrieved successfully');
  } catch (error) {
    return errorResponse('Failed to fetch cities', 500);
  }
}

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = citySchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const city = await createCity(validation.data);
    return successResponse(city, 'City created successfully', 201);
  } catch (error) {
    if (error.message === 'CITY_EXISTS') return errorResponse('City already exists', 409);
    return errorResponse('Failed to create city', 500);
  }
}
