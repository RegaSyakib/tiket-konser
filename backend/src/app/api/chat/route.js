const { z } = require('zod');
const { getChatThreads, getConversation, sendMessage } = require('../../../services/chat.service');
const { authenticateRequest } = require('../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../lib/response');

const chatMessageSchema = z.object({
  user_id: z.number().int().positive().optional(),
  message: z.string().min(1, 'Pesan tidak boleh kosong'),
});

export async function GET(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const { searchParams } = new URL(request.url);
    const targetUserId = searchParams.get('user_id');

    if (user.role === 'ADMIN') {
      if (targetUserId) {
        const messages = await getConversation(Number(targetUserId));
        return successResponse(messages, 'Conversation history retrieved');
      } else {
        const threads = await getChatThreads();
        return successResponse(threads, 'Chat threads retrieved');
      }
    } else {
      const messages = await getConversation(user.id);
      return successResponse(messages, 'User chat history retrieved');
    }
  } catch (error) {
    console.error('GET Chat Error:', error);
    return errorResponse('Failed to fetch chat messages', 500);
  }
}

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const body = await request.json();
    const validation = chatMessageSchema.safeParse(body);
    if (!validation.success) {
      return errorResponse('Validation error', 400, validation.error.errors);
    }

    let targetUserId = user.id;
    let isAdminReply = false;

    if (user.role === 'ADMIN') {
      if (!validation.data.user_id) {
        return errorResponse('Target user_id is required for admin replies', 400);
      }
      targetUserId = validation.data.user_id;
      isAdminReply = true;
    }

    const newMessage = await sendMessage({
      senderId: user.id,
      userId: targetUserId,
      message: validation.data.message,
      isAdminReply,
    });

    return successResponse(newMessage, 'Pesan berhasil terkirim', 201);
  } catch (error) {
    console.error('POST Chat Error:', error);
    return errorResponse('Failed to send chat message', 500);
  }
}
