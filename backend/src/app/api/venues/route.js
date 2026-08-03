const { z } = require('zod');
const { getAllVenues, createVenue } = require('../../../services/venue.service');
const { authenticateRequest, authorizeRoles } = require('../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../lib/response');

const venueSchema = z.object({
  city_id: z.number().int().positive('Valid City ID is required'),
  name: z.string().min(2, 'Venue name is required'),
  address: z.string().min(5, 'Address is required'),
  capacity: z.number().int().positive('Capacity must be greater than 0'),
  google_maps_embed: z.string().nullable().optional(),
});

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const cityId = searchParams.get('city_id');

    const venues = await getAllVenues(cityId ? Number(cityId) : null);
    return successResponse(venues, 'Venues fetched successfully');
  } catch (error) {
    return errorResponse('Failed to fetch venues', 500);
  }
}

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = venueSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const venue = await createVenue(validation.data);
    return successResponse(venue, 'Venue created successfully', 201);
  } catch (error) {
    return errorResponse('Failed to create venue', 500);
  }
}
