const { z } = require('zod');
const { getConcertById, updateConcert, deleteConcert } = require('../../../../services/concert.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

const concertSchema = z.object({
  venue_id: z.number().int().positive('Venue ID is required'),
  title: z.string().min(2, 'Concert title is required'),
  description: z.string().min(2, 'Description is required'),
  genre: z.string().min(2, 'Genre is required'),
  banner_url: z.string().min(1, 'Banner image URL is required'),
  event_date: z.string().min(1, 'Event date is required'),
  event_time: z.string().min(1, 'Event time is required'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SOLD_OUT', 'CANCELLED', 'FINISHED']).optional().default('PUBLISHED'),
  is_sales_open: z.preprocess((val) => Boolean(val), z.boolean()),
  artist_ids: z.array(z.number().int().positive()).optional().default([]),
});

export async function GET(request, { params }) {
  try {
    const concert = await getConcertById(params.id);
    return successResponse(concert, 'Concert detail fetched successfully');
  } catch (error) {
    if (error.message === 'CONCERT_NOT_FOUND') return errorResponse('Concert not found', 404);
    return errorResponse('Failed to fetch concert detail', 500);
  }
}

export async function PUT(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = concertSchema.safeParse(body);
    if (!validation.success) {
      console.error('Validation Error PUT concert:', validation.error.errors);
      return errorResponse('Validation error: ' + validation.error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join('; '), 400);
    }

    const concert = await updateConcert(params.id, validation.data);
    return successResponse(concert, 'Concert updated successfully');
  } catch (error) {
    console.error('Update Concert Error:', error);
    if (error.message === 'CONCERT_NOT_FOUND') return errorResponse('Concert not found', 404);
    return errorResponse(error.message || 'Failed to update concert', 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    await deleteConcert(params.id);
    return successResponse(null, 'Concert deleted successfully');
  } catch (error) {
    if (error.message === 'CONCERT_NOT_FOUND') return errorResponse('Concert not found', 404);
    return errorResponse('Failed to delete concert', 500);
  }
}
