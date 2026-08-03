const { z } = require('zod');
const { toggleConcertSales } = require('../../../../../services/concert.service');
const { authenticateRequest, authorizeRoles } = require('../../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../../lib/response');

const toggleSchema = z.object({
  is_sales_open: z.boolean(),
});

export async function PATCH(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = toggleSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const concert = await toggleConcertSales(params.id, validation.data.is_sales_open);
    return successResponse(concert, `Concert ticket sales ${validation.data.is_sales_open ? 'opened' : 'closed'} successfully`);
  } catch (error) {
    if (error.message === 'CONCERT_NOT_FOUND') return errorResponse('Concert not found', 404);
    return errorResponse('Failed to toggle concert sales', 500);
  }
}
