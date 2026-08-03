const { z } = require('zod');
const { validatePromoCode } = require('../../../../services/promo.service');
const { authenticateRequest } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

const validateSchema = z.object({
  code: z.string().min(1, 'Promo code is required'),
  total_amount: z.number().positive('Total amount must be positive'),
});

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const body = await request.json();
    const validation = validateSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const result = await validatePromoCode(validation.data);
    return successResponse(result, 'Promo code applied successfully');
  } catch (error) {
    if (error.message === 'PROMO_INVALID_OR_EXPIRED') return errorResponse('Promo code is invalid or has expired', 400);
    if (error.message === 'PROMO_QUOTA_EXCEEDED') return errorResponse('Promo code usage limit reached', 400);
    if (error.message === 'PROMO_MIN_PURCHASE_NOT_MET') return errorResponse('Minimum transaction amount for this promo is not met', 400);
    return errorResponse('Failed to validate promo code', 500);
  }
}
