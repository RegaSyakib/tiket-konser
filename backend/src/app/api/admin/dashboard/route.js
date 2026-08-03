const { getAdminDashboardSummary } = require('../../../../services/dashboard.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

export async function GET(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const summary = await getAdminDashboardSummary();
    return successResponse(summary, 'Dashboard summary fetched successfully');
  } catch (error) {
    console.error('Admin Dashboard API Error:', error);
    return errorResponse('Failed to fetch dashboard summary', 500);
  }
}
