const { z } = require('zod');
const { getTicketsByConcertId, createTicketCategory } = require('../../../../../services/ticket.service');
const { authenticateRequest, authorizeRoles } = require('../../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../../lib/response');

const createTicketSchema = z.object({
  name: z.string().min(2, 'Category name is required'),
  description: z.string().nullable().optional(),
  price: z.number().nonnegative('Price must be greater than or equal to 0'),
  total_quota: z.number().int().positive('Total quota must be greater than 0'),
  type: z.enum(['SEATED', 'FESTIVAL']).optional().default('FESTIVAL'),
});

export async function GET(request, { params }) {
  try {
    const tickets = await getTicketsByConcertId(params.id);
    return successResponse(tickets, 'Ticket categories fetched successfully');
  } catch (error) {
    return errorResponse('Failed to fetch ticket categories', 500);
  }
}

export async function POST(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = createTicketSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const ticket = await createTicketCategory({
      concert_id: Number(params.id),
      ...validation.data,
    });

    return successResponse(ticket, 'Ticket category created successfully', 201);
  } catch (error) {
    return errorResponse('Failed to create ticket category', 500);
  }
}
