const crypto = require('crypto');

const DOKU_CLIENT_ID = process.env.DOKU_CLIENT_ID || 'BRN-0256-1785750845916';
const DOKU_SECRET_KEY = process.env.DOKU_SECRET_KEY || 'SK-j7qj1dU08fWjt0uEIYcO';
const DOKU_API_URL = process.env.DOKU_API_URL || 'https://api-sandbox.doku.com';

/**
 * Sanitize string values to match DOKU allowed character set: [a-zA-Z0-9 .-/+,=_:'@%()]
 */
function sanitizeDokuString(str = '') {
  return String(str).replace(/[^a-zA-Z0-9 .-/+,=_:'@%()]/g, '').trim();
}

/**
 * Generate DOKU Signature for API requests
 */
function generateDokuSignature(clientId, requestId, requestTimestamp, targetPath, bodyObj, secretKey) {
  const jsonBody = JSON.stringify(bodyObj);
  const digest = crypto.createHash('sha256').update(jsonBody).digest('base64');
  
  const componentString = `Client-Id:${clientId}\nRequest-Id:${requestId}\nRequest-Timestamp:${requestTimestamp}\nRequest-Target:${targetPath}\nDigest:${digest}`;

  const hmac = crypto.createHmac('sha256', secretKey).update(componentString).digest('base64');
  return `HMACSHA256=${hmac}`;
}

/**
 * Create DOKU Checkout Payment Request
 */
async function createDokuCheckoutPayment({ orderNumber, amount, customerName, customerEmail, customerPhone, items = [] }) {
  const targetPath = '/checkout/v1/payment';
  const requestId = `REQ-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const requestTimestamp = new Date().toISOString().slice(0, 19) + 'Z';

  const cleanOrderNumber = sanitizeDokuString(orderNumber);
  const cleanCustomerName = sanitizeDokuString(customerName) || 'Customer ConcertHub';
  const cleanCustomerEmail = sanitizeDokuString(customerEmail) || 'customer@concerthub.id';
  const cleanCustomerPhone = sanitizeDokuString(customerPhone) || '081234567890';

  // Format line items
  const lineItems = items.length > 0 ? items.map((item) => ({
    name: sanitizeDokuString(item.name) || 'Tiket Konser',
    price: Math.round(Number(item.price)),
    quantity: Number(item.quantity || 1),
  })) : [
    {
      name: sanitizeDokuString(`Tiket Order ${cleanOrderNumber}`),
      price: Math.round(Number(amount)),
      quantity: 1,
    }
  ];

  const payload = {
    order: {
      invoice_number: cleanOrderNumber,
      amount: Math.round(Number(amount)),
      line_items: lineItems,
    },
    payment: {
      payment_due_date: 60, // 60 minutes validity
    },
    customer: {
      name: cleanCustomerName,
      email: cleanCustomerEmail,
      phone: cleanCustomerPhone,
    },
  };

  const signature = generateDokuSignature(
    DOKU_CLIENT_ID,
    requestId,
    requestTimestamp,
    targetPath,
    payload,
    DOKU_SECRET_KEY
  );

  const headers = {
    'Client-Id': DOKU_CLIENT_ID,
    'Request-Id': requestId,
    'Request-Timestamp': requestTimestamp,
    'Signature': signature,
    'Content-Type': 'application/json',
  };

  try {
    const response = await fetch(`${DOKU_API_URL}${targetPath}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error('DOKU API Error Response:', responseData);
      return {
        success: false,
        payment_url: `https://checkout-sandbox.doku.com/payment/page?invoice=${cleanOrderNumber}`,
        invoice_number: cleanOrderNumber,
        error: responseData,
      };
    }

    const paymentUrl = responseData.response?.payment?.url || responseData.payment?.url || `https://checkout-sandbox.doku.com/payment/page?invoice=${cleanOrderNumber}`;

    return {
      success: true,
      payment_url: paymentUrl,
      invoice_number: responseData.response?.order?.invoice_number || cleanOrderNumber,
      raw: responseData,
    };
  } catch (error) {
    console.error('Failed to call DOKU Checkout API:', error.message);
    return {
      success: false,
      payment_url: `https://checkout-sandbox.doku.com/payment/page?invoice=${cleanOrderNumber}`,
      invoice_number: cleanOrderNumber,
      error: error.message,
    };
  }
}

/**
 * Verify DOKU Webhook Notification Signature
 */
function verifyDokuNotificationSignature(clientId, requestId, requestTimestamp, targetPath, bodyObj, signatureHeader) {
  const expectedSignature = generateDokuSignature(
    clientId,
    requestId,
    requestTimestamp,
    targetPath,
    bodyObj,
    DOKU_SECRET_KEY
  );

  return expectedSignature === signatureHeader;
}

module.exports = {
  sanitizeDokuString,
  generateDokuSignature,
  createDokuCheckoutPayment,
  verifyDokuNotificationSignature,
};
