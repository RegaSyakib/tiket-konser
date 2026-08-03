const { z } = require('zod');
const { getAllConcerts, createConcert } = require('../../../services/concert.service');
const { authenticateRequest, authorizeRoles } = require('../../../middlewares/auth');
const { successResponse, paginateResponse, errorResponse } = require('../../../lib/response');

const concertSchema = z.object({
  venue_id: z.number().int().positive('Venue ID is required'),
  title: z.string().min(2, 'Concert title is required'),
  description: z.string().min(2, 'Description is required'),
  genre: z.string().min(2, 'Genre is required'),
  banner_url: z.string().min(1, 'Banner image URL is required'),
  event_date: z.string().min(1, 'Event date is required'),
  event_time: z.string().min(1, 'Event time is required'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SOLD_OUT', 'CANCELLED', 'FINISHED']).optional().default('PUBLISHED'),
  is_sales_open: z.preprocess((val) => Boolean(val), z.boolean()).optional().default(true),
  artist_ids: z.array(z.number().int().positive()).optional().default([]),
});

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const city_id = searchParams.get('city_id');
    const genre = searchParams.get('genre');
    const status = searchParams.get('status') || 'PUBLISHED';
    const sort = searchParams.get('sort') || 'date_asc';
    const page = searchParams.get('page') || 1;
    const limit = searchParams.get('limit') || 10;

    const result = await getAllConcerts({
      search,
      city_id: city_id ? Number(city_id) : null,
      genre,
      status,
      sort,
      page,
      limit,
    });

    return paginateResponse(result.concerts, result.page, result.limit, result.total, 'Concerts retrieved successfully');
  } catch (error) {
    console.error('Get Concerts Error:', error);
    return errorResponse('Failed to fetch concerts', 500);
  }
}

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = concertSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const concert = await createConcert(validation.data);
    return successResponse(concert, 'Concert created successfully', 201);
  } catch (error) {
    console.error('Create Concert Error:', error);
    return errorResponse('Failed to create concert', 500);
  }
}
