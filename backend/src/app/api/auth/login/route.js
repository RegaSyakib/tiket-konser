const { z } = require('zod');
const { loginUser } = require('../../../../services/auth.service');
const { successResponse, errorResponse } = require('../../../../lib/response');

// Input Validation Schema using Zod
const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(1, 'Kata sandi harus diisi'),
});

export async function POST(request) {
  try {
    const body = await request.json();

    // 1. Validate payload
    const validationResult = loginSchema.safeParse(body);
    if (!validationResult.success) {
      const issues = validationResult.error?.issues || validationResult.error?.errors || [];
      const formattedErrors = issues.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));
      const firstErrorMessage = formattedErrors[0]?.message || 'Validasi gagal';
      return errorResponse(firstErrorMessage, 400, formattedErrors);
    }

    // 2. Call service to login
    const result = await loginUser(validationResult.data);

    // 3. Return success response
    return successResponse(result, 'Login successful', 200);
  } catch (error) {
    console.error('Login API Error:', error);
    if (error.message === 'INVALID_CREDENTIALS') {
      return errorResponse('Email atau kata sandi yang Anda masukkan salah.', 401);
    }
    return errorResponse(error.message || 'Terjadi kesalahan pada server saat login.', 500);
  }
}

