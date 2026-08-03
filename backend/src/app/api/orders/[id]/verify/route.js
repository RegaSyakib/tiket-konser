const { z } = require('zod');
const { verifyPayment } = require('../../../../../services/order.service');
const { authenticateRequest, authorizeRoles } = require('../../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../../lib/response');

const verifySchema = z.object({
  status: z.enum(['APPROVED', 'REJECTED']),
  rejection_reason: z.string().nullable().optional(),
});

export async function POST(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = verifySchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const order = await verifyPayment(params.id, user.id, validation.data);
    return successResponse(order, `Order payment ${validation.data.status === 'APPROVED' ? 'approved and E-Tickets issued' : 'rejected'}`);
  } catch (error) {
    if (error.message === 'ORDER_NOT_FOUND') return errorResponse('Order not found', 404);
    return errorResponse('Failed to verify order payment', 500);
  }
}
