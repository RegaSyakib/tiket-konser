const fs = require('fs');
const path = require('path');
const { authenticateRequest, authorizeRoles } = require('../../../middlewares/auth');
const { successResponse, errorResponse } = require('../../../lib/response');

export async function POST(request) {
  try {
    const { user, error } = await authenticateRequest(request);
    if (error) return error;

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string') {
      return errorResponse('No valid file uploaded', 400);
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || '.jpg';
    const filename = `file_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}${ext}`;

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${filename}`;
    return successResponse({ url: publicUrl, filename }, 'File uploaded successfully', 201);
  } catch (error) {
    console.error('File Upload Error:', error);
    return errorResponse('Failed to upload file', 500);
  }
}
