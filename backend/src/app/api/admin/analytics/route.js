const { getSalesAnalytics } = require('../../../../services/dashboard.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

export async function GET(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const analytics = await getSalesAnalytics();
    return successResponse(analytics, 'Sales analytics fetched successfully');
  } catch (error) {
    console.error('Admin Analytics API Error:', error);
    return errorResponse('Failed to fetch sales analytics', 500);
  }
}
