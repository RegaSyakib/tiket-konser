const { NextResponse } = require('next/server');

/**
 * Standardized Success Response Generator
 */
function successResponse(data = null, message = 'Success', statusCode = 200) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status: statusCode }
  );
}

/**
 * Standardized Error Response Generator
 */
function errorResponse(message = 'An error occurred', statusCode = 400, errors = null) {
  const responseBody = {
    success: false,
    message,
  };

  if (errors) {
    responseBody.errors = errors;
  }

  return NextResponse.json(responseBody, { status: statusCode });
}

/**
 * Standardized Pagination Response Generator
 */
function paginateResponse(data = [], page = 1, limit = 10, total = 0, message = 'Success') {
  const totalPages = Math.ceil(total / limit);

  return NextResponse.json(
    {
      success: true,
      message,
      data,
      meta: {
        page: Number(page),
        limit: Number(limit),
        total: Number(total),
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    },
    { status: 200 }
  );
}

module.exports = {
  successResponse,
  errorResponse,
  paginateResponse,
};
