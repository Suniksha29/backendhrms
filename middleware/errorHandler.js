const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  console.error(`[ERROR] ${status} - ${message}`);
  res.status(status).json({
    success: false,
    status,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    status: 404,
    message: 'Route not found'
  });
};
class AppError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
    Error.captureStackTrace(this, this.constructor);
  }
}
module.exports = {
  errorHandler,
  notFoundHandler,
  AppError
};
