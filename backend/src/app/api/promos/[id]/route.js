const { z } = require('zod');
const { getPromoById, updatePromo, deletePromo } = require('../../../../services/promo.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

const updatePromoSchema = z.object({
  code: z.string().min(3, 'Promo code is required'),
  discount_type: z.enum(['PERCENTAGE', 'NOMINAL']),
  discount_value: z.number().positive('Discount value must be positive'),
  min_purchase: z.number().nonnegative().optional().default(0),
  max_discount: z.number().nullable().optional(),
  quota: z.number().int().positive('Quota must be positive'),
  valid_until: z.string().regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/, 'Valid until must be YYYY-MM-DD HH:MM:SS'),
  is_active: z.boolean(),
});

export async function GET(request, { params }) {
  try {
    const promo = await getPromoById(params.id);
    return successResponse(promo, 'Promo detail fetched');
  } catch (error) {
    if (error.message === 'PROMO_NOT_FOUND') return errorResponse('Promo not found', 404);
    return errorResponse('Failed to fetch promo detail', 500);
  }
}

export async function PUT(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = updatePromoSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const promo = await updatePromo(params.id, validation.data);
    return successResponse(promo, 'Promo updated successfully');
  } catch (error) {
    if (error.message === 'PROMO_NOT_FOUND') return errorResponse('Promo not found', 404);
    return errorResponse('Failed to update promo', 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    await deletePromo(params.id);
    return successResponse(null, 'Promo deleted successfully');
  } catch (error) {
    if (error.message === 'PROMO_NOT_FOUND') return errorResponse('Promo not found', 404);
    return errorResponse('Failed to delete promo', 500);
  }
}
