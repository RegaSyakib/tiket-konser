const { z } = require('zod');
const { createOrder, getCustomerOrders, getAdminOrders } = require('../../../services/order.service');
const { authenticateRequest } = require('../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../lib/response');

const holderSchema = z.object({
  name: z.string().min(2, 'Holder name is required'),
  identity_number: z.string().min(5, 'Identity number (KTP/Passport) is required'),
  email: z.string().email('Invalid holder email format'),
  phone: z.string().min(5, 'Holder phone number is required'),
});

const itemSchema = z.object({
  ticket_category_id: z.number().int().positive('Ticket category ID is required'),
  quantity: z.number().int().positive('Quantity must be at least 1'),
  holders: z.array(holderSchema).min(1, 'Holder details required'),
});

const createOrderSchema = z.object({
  promo_code: z.string().optional(),
  items: z.array(itemSchema).min(1, 'Order must contain at least one item'),
});

export async function GET(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let orders = [];
    if (user.role === 'ADMIN') {
      orders = await getAdminOrders(status);
    } else {
      orders = await getCustomerOrders(user.id, status);
    }

    return successResponse(orders, 'Orders fetched successfully');
  } catch (error) {
    console.error('GET Orders Error:', error);
    return errorResponse('Failed to fetch orders', 500);
  }
}

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const body = await request.json();
    const validation = createOrderSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const order = await createOrder(user.id, validation.data);
    return successResponse(order, 'Order created successfully with 15-minute seat reservation', 201);
  } catch (error) {
    if (error.message.startsWith('INSUFFICIENT_QUOTA')) {
      return errorResponse(`Insufficient ticket quota available for ${error.message.split(':')[1]}`, 400);
    }
    if (error.message === 'MAX_TICKETS_PER_ORDER_EXCEEDED') {
      return errorResponse('Maximum 5 tickets allowed per booking transaction', 400);
    }
    console.error('POST Create Order Error:', error);
    return errorResponse('Failed to create order', 500);
  }
}
