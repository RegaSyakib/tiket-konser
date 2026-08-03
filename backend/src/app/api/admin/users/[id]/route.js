const { z } = require('zod');
const { updateUserRole } = require('../../../../../services/dashboard.service');
const { authenticateRequest, authorizeRoles } = require('../../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../../lib/response');

const roleSchema = z.object({
  role: z.enum(['ADMIN', 'CUSTOMER']),
});

export async function PATCH(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = roleSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    await updateUserRole(params.id, validation.data.role);
    return successResponse(null, `User role updated to ${validation.data.role} successfully`);
  } catch (error) {
    return errorResponse('Failed to update user role', 500);
  }
}
