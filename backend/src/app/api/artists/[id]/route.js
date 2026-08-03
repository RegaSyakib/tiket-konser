const { z } = require('zod');
const { getArtistById, updateArtist, deleteArtist } = require('../../../../services/artist.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

const artistSchema = z.object({
  name: z.string().min(2, 'Artist name is required'),
  bio: z.string().nullable().optional(),
  photo_url: z.string().nullable().optional(),
  social_media_links: z.record(z.string()).nullable().optional(),
});

export async function GET(request, { params }) {
  try {
    const artist = await getArtistById(params.id);
    return successResponse(artist, 'Artist detail fetched successfully');
  } catch (error) {
    if (error.message === 'ARTIST_NOT_FOUND') return errorResponse('Artist not found', 404);
    return errorResponse('Failed to fetch artist detail', 500);
  }
}

export async function PUT(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = artistSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const artist = await updateArtist(params.id, validation.data);
    return successResponse(artist, 'Artist updated successfully');
  } catch (error) {
    if (error.message === 'ARTIST_NOT_FOUND') return errorResponse('Artist not found', 404);
    return errorResponse('Failed to update artist', 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    await deleteArtist(params.id);
    return successResponse(null, 'Artist deleted successfully');
  } catch (error) {
    if (error.message === 'ARTIST_NOT_FOUND') return errorResponse('Artist not found', 404);
    return errorResponse('Failed to delete artist', 500);
  }
}
