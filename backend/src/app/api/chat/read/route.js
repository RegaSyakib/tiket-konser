const { markAsRead } = require('../../../../services/chat.service');
const { authenticateRequest } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

export async function PATCH(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const { searchParams } = new URL(request.url);
    const targetUserId = searchParams.get('user_id');

    const isAdmin = user.role === 'ADMIN';
    const userIdToMark = isAdmin ? Number(targetUserId || 0) : user.id;

    if (!userIdToMark) {
      return errorResponse('user_id is required', 400);
    }

    await markAsRead(userIdToMark, isAdmin);
    return successResponse(null, 'Messages marked as read');
  } catch (error) {
    console.error('PATCH Chat Read Error:', error);
    return errorResponse('Failed to mark messages as read', 500);
  }
}
