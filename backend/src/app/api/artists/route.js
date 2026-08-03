const { z } = require('zod');
const { getAllArtists, createArtist } = require('../../../services/artist.service');
const { authenticateRequest, authorizeRoles } = require('../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../lib/response');

const artistSchema = z.object({
  name: z.string().min(2, 'Artist name is required'),
  bio: z.string().nullable().optional(),
  photo_url: z.string().nullable().optional(),
  social_media_links: z.record(z.string()).nullable().optional(),
});

export async function GET() {
  try {
    const artists = await getAllArtists();
    return successResponse(artists, 'Artists fetched successfully');
  } catch (error) {
    return errorResponse('Failed to fetch artists', 500);
  }
}

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = artistSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const artist = await createArtist(validation.data);
    return successResponse(artist, 'Artist created successfully', 201);
  } catch (error) {
    return errorResponse('Failed to create artist', 500);
  }
}
