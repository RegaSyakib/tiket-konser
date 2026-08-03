const { getUserNotifications, markNotificationAsRead } = require('../../../services/dashboard.service');
const { authenticateRequest } = require('../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../lib/response');

export async function GET(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const notifications = await getUserNotifications(user.id);
    return successResponse(notifications, 'Notifications fetched successfully');
  } catch (error) {
    return errorResponse('Failed to fetch notifications', 500);
  }
}

export async function PATCH(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const body = await request.json();
    if (!body.id) return errorResponse('Notification ID is required', 400);

    await markNotificationAsRead(body.id, user.id);
    return successResponse(null, 'Notification marked as read');
  } catch (error) {
    return errorResponse('Failed to update notification', 500);
  }
}
