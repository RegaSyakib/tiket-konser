const { getAdminUsersList } = require('../../../../services/dashboard.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

export async function GET(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const users = await getAdminUsersList();
    return successResponse(users, 'Admin user list fetched successfully');
  } catch (error) {
    console.error('Admin Users API Error:', error);
    return errorResponse('Failed to fetch user list', 500);
  }
}
