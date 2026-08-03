const { z } = require('zod');
const { adjustTicketQuota } = require('../../../../../services/ticket.service');
const { authenticateRequest, authorizeRoles } = require('../../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../../lib/response');

const quotaSchema = z.object({
  total_quota_adjustment: z.number().int('Adjustment must be an integer (positive or negative)'),
});

export async function PATCH(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = quotaSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const ticket = await adjustTicketQuota(params.id, validation.data);
    return successResponse(ticket, 'Ticket quota adjusted successfully');
  } catch (error) {
    if (error.message === 'TICKET_CATEGORY_NOT_FOUND') return errorResponse('Ticket category not found', 404);
    if (error.message === 'INVALID_QUOTA_ADJUSTMENT') return errorResponse('Quota adjustment causes negative total stock', 400);
    return errorResponse('Failed to adjust ticket quota', 500);
  }
}
