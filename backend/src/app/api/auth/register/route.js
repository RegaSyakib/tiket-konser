const { z } = require('zod');
const { registerUser } = require('../../../../services/auth.service');
const { successResponse, errorResponse } = require('../../../../lib/response');

// Input Validation Schema using Zod
const registerSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(6, 'Kata sandi minimal 6 karakter'),
  phone: z.string().optional().or(z.literal('')),
  role: z.enum(['CUSTOMER', 'ADMIN']).optional().default('CUSTOMER'),
});

export async function POST(request) {
  try {
    const body = await request.json();

    // 1. Validate payload
    const validationResult = registerSchema.safeParse(body);
    if (!validationResult.success) {
      const issues = validationResult.error?.issues || validationResult.error?.errors || [];
      const formattedErrors = issues.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));
      const firstErrorMessage = formattedErrors[0]?.message || 'Validasi gagal';
      return errorResponse(firstErrorMessage, 400, formattedErrors);
    }

    // 2. Call service to register
    const result = await registerUser(validationResult.data);

    // 3. Return success response
    return successResponse(result, 'User registered successfully', 201);
  } catch (error) {
    console.error('Register API Error:', error);
    if (error.message === 'EMAIL_EXISTS') {
      return errorResponse('Email sudah terdaftar. Silakan gunakan email lain atau masuk.', 409);
    }
    return errorResponse(error.message || 'Terjadi kesalahan pada server saat pendaftaran.', 500);
  }
}

