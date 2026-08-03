const { authenticateRequest } = require('../../../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../../../lib/response');
const { approveDokuPaymentByInvoice, getOrderDetail } = require('../../../../../services/order.service');

export async function POST(request, { params }) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const orderId = params.id;
    const order = await getOrderDetail(orderId, user);

    if (!order) {
      return errorResponse('Order tidak ditemukan', 404);
    }

    if (order.status === 'PAID') {
      return successResponse(order, 'Pembayaran sudah lunas dan E-Ticket siap digunakan');
    }

    // Auto approve DOKU payment automatically
    const approved = await approveDokuPaymentByInvoice(order.order_number);

    if (!approved) {
      return errorResponse('Gagal memverifikasi pembayaran DOKU', 400);
    }

    const updatedOrder = await getOrderDetail(orderId, user);
    return successResponse(updatedOrder, 'Pembayaran DOKU otomatis disetujui! E-Ticket Anda telah diterbitkan. 🎉');
  } catch (err) {
    console.error('Verify DOKU Auto-Approve Error:', err);
    return errorResponse(err.message || 'Gagal memproses verifikasi otomatis DOKU', 500);
  }
}
