const { successResponse, errorResponse } = require('../../../../../lib/response');
const { approveDokuPaymentByInvoice } = require('../../../../../services/order.service');

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('DOKU Payment Notification Body Received:', JSON.stringify(body));

    // Extract invoice number & transaction status
    const invoiceNumber = body.order?.invoice_number || body.transaction?.order?.invoice_number || body.invoice_number;
    const transactionStatus = (body.transaction?.status || body.order?.status || body.status || 'SUCCESS').toUpperCase();

    if (!invoiceNumber) {
      return errorResponse('Invoice number missing in notification', 400);
    }

    if (transactionStatus === 'SUCCESS' || transactionStatus === 'PAID') {
      const approved = await approveDokuPaymentByInvoice(invoiceNumber);
      if (approved) {
        return successResponse({ invoice_number: invoiceNumber, status: 'PAID' }, 'DOKU notification processed successfully');
      } else {
        return errorResponse('Order not found for invoice number', 444);
      }
    }

    return successResponse({ invoice_number: invoiceNumber, status: transactionStatus }, 'Notification received');
  } catch (error) {
    console.error('DOKU Notification Error:', error);
    return errorResponse('Failed to process DOKU notification', 500);
  }
}
