import { AppError } from '../utils/error.js';

const errorHandler = (error, req, res, next) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      status: error.status,
      message: error.message,
    });
  }

  console.error('Unexpected error:', error);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error',
  });
};

export { errorHandler };