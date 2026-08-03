const { getOrderDetail } = require('../../../../services/order.service');
const { authenticateRequest } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

export async function GET(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const order = await getOrderDetail(params.id, user);
    return successResponse(order, 'Order details fetched successfully');
  } catch (error) {
    if (error.message === 'ORDER_NOT_FOUND') return errorResponse('Order not found', 404);
    if (error.message === 'FORBIDDEN') return errorResponse('Access denied for this order', 403);
    return errorResponse('Failed to fetch order details', 500);
  }
}
