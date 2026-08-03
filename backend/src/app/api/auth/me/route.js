const { authenticateRequest } = require('../../../../middlewares/auth');
const { getUserProfile } = require('../../../../services/auth.service');
const { successResponse, errorResponse } = require('../../../../lib/response');

export async function GET(request) {
  try {
    // 1. Authenticate Request via JWT Bearer Middleware
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    // 2. Fetch fresh user profile
    const profile = await getUserProfile(user.id);

    // 3. Return user profile
    return successResponse(profile, 'Profile fetched successfully', 200);
  } catch (error) {
    console.error('Me API Error:', error);
    return errorResponse('Internal server error fetching profile', 500);
  }
}
