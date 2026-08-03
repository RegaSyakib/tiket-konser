const { z } = require('zod');
const { getCityById, updateCity, deleteCity } = require('../../../../services/city.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

const citySchema = z.object({
  name: z.string().min(2, 'City name is required'),
  province: z.string().min(2, 'Province name is required'),
});

export async function GET(request, { params }) {
  try {
    const city = await getCityById(params.id);
    return successResponse(city, 'City detail fetched successfully');
  } catch (error) {
    if (error.message === 'CITY_NOT_FOUND') return errorResponse('City not found', 404);
    return errorResponse('Failed to fetch city detail', 500);
  }
}

export async function PUT(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = citySchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const city = await updateCity(params.id, validation.data);
    return successResponse(city, 'City updated successfully');
  } catch (error) {
    if (error.message === 'CITY_NOT_FOUND') return errorResponse('City not found', 404);
    return errorResponse('Failed to update city', 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    await deleteCity(params.id);
    return successResponse(null, 'City deleted successfully');
  } catch (error) {
    if (error.message === 'CITY_NOT_FOUND') return errorResponse('City not found', 404);
    if (error.message === 'CITY_HAS_VENUES') return errorResponse('Cannot delete city that has linked venues', 400);
    return errorResponse('Failed to delete city', 500);
  }
}
