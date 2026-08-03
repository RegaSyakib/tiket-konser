const { z } = require('zod');
const { getVenueById, updateVenue, deleteVenue } = require('../../../../services/venue.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

const venueSchema = z.object({
  city_id: z.number().int().positive('Valid City ID is required'),
  name: z.string().min(2, 'Venue name is required'),
  address: z.string().min(5, 'Address is required'),
  capacity: z.number().int().positive('Capacity must be greater than 0'),
  google_maps_embed: z.string().nullable().optional(),
});

export async function GET(request, { params }) {
  try {
    const venue = await getVenueById(params.id);
    return successResponse(venue, 'Venue detail fetched successfully');
  } catch (error) {
    if (error.message === 'VENUE_NOT_FOUND') return errorResponse('Venue not found', 404);
    return errorResponse('Failed to fetch venue detail', 500);
  }
}

export async function PUT(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = venueSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const venue = await updateVenue(params.id, validation.data);
    return successResponse(venue, 'Venue updated successfully');
  } catch (error) {
    if (error.message === 'VENUE_NOT_FOUND') return errorResponse('Venue not found', 404);
    return errorResponse('Failed to update venue', 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    await deleteVenue(params.id);
    return successResponse(null, 'Venue deleted successfully');
  } catch (error) {
    if (error.message === 'VENUE_NOT_FOUND') return errorResponse('Venue not found', 404);
    if (error.message === 'VENUE_HAS_CONCERTS') return errorResponse('Cannot delete venue linked to active concerts', 400);
    return errorResponse('Failed to delete venue', 500);
  }
}
