const { z } = require('zod');
const { getTicketCategoryById, updateTicketCategory, deleteTicketCategory } = require('../../../../services/ticket.service');
const { authenticateRequest, authorizeRoles } = require('../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../lib/response');

const updateTicketSchema = z.object({
  name: z.string().min(2, 'Category name is required'),
  description: z.string().nullable().optional(),
  price: z.number().nonnegative('Price must be non-negative'),
  type: z.enum(['SEATED', 'FESTIVAL']),
});

export async function GET(request, { params }) {
  try {
    const ticket = await getTicketCategoryById(params.id);
    return successResponse(ticket, 'Ticket category detail fetched');
  } catch (error) {
    if (error.message === 'TICKET_CATEGORY_NOT_FOUND') return errorResponse('Ticket category not found', 404);
    return errorResponse('Failed to fetch ticket category detail', 500);
  }
}

export async function PUT(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    const body = await request.json();
    const validation = updateTicketSchema.safeParse(body);
    if (!validation.success) return errorResponse('Validation error', 400, validation.error.errors);

    const ticket = await updateTicketCategory(params.id, validation.data);
    return successResponse(ticket, 'Ticket category updated successfully');
  } catch (error) {
    if (error.message === 'TICKET_CATEGORY_NOT_FOUND') return errorResponse('Ticket category not found', 404);
    return errorResponse('Failed to update ticket category', 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const authErr = authorizeRoles(user, ['ADMIN']);
    if (authErr) return authErr;

    await deleteTicketCategory(params.id);
    return successResponse(null, 'Ticket category deleted successfully');
  } catch (error) {
    if (error.message === 'TICKET_CATEGORY_NOT_FOUND') return errorResponse('Ticket category not found', 404);
    if (error.message === 'TICKET_CATEGORY_HAS_ORDERS') return errorResponse('Cannot delete category with active orders', 400);
    return errorResponse('Failed to delete ticket category', 500);
  }
}
