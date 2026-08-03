const { z } = require('zod');
const { getAllPromos, createPromo } = require('../../../services/promo.service');
const { authenticateRequest, authorizeRoles } = require('../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../lib/response');

const promoSchema = z.object({
  code: z.string().min(3, 'Promo code is required'),
  discount_type: z.enum(['PERCENTAGE', 'NOMINAL']),
  discount_value: z.number().positive('Discount value must be positive'),
  min_purchase: z.number().nonnegative().optional().default(0),
  max_discount: z.number().nullable().optional(),
  quota: z.number().int().positive('Quota must be positive'),
  valid_until: z.string().regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/, 'Valid until must be YYYY-MM-DD HH:MM:SS'),
});

export async function GET(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const promos = await getAllPromos();
    return successResponse(promos, 'Promos fetched successfully');
  } catch (error) {
    return errorResponse('Failed to fetch promos', 500);
  }
}

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = promoSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const promo = await createPromo(validation.data);
    return successResponse(promo, 'Promo code created successfully', 201);
  } catch (error) {
    if (error.message === 'PROMO_CODE_EXISTS') return errorResponse('Promo code already exists', 409);
    return errorResponse('Failed to create promo code', 500);
  }
}
