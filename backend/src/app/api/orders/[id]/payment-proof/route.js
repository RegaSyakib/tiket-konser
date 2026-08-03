const { z } = require('zod');
const { uploadPaymentProof } = require('../../../../../services/order.service');
const { authenticateRequest } = require('../../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../../lib/response');

const proofSchema = z.object({
  image_url: z.string().min(1, 'Proof image URL is required'),
  sender_account_name: z.string().min(2, 'Sender account name is required'),
  notes: z.string().nullable().optional(),
});

export async function POST(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const body = await request.json();
    const validation = proofSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const order = await uploadPaymentProof(params.id, user.id, validation.data);
    return successResponse(order, 'Payment proof uploaded successfully. Awaiting admin verification.');
  } catch (error) {
    if (error.message === 'ORDER_NOT_FOUND') return errorResponse('Order not found', 404);
    if (error.message === 'FORBIDDEN') return errorResponse('Access denied', 403);
    if (error.message === 'INVALID_ORDER_STATUS_FOR_PAYMENT') return errorResponse('Payment proof can only be uploaded for pending orders', 400);
    return errorResponse('Failed to upload payment proof', 500);
  }
}
