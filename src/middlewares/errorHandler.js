// Centralized error handling middleware
const errorHandler = (err, req, res, next) => {
    // Log full error in server logs
    console.error(err.stack);
  
    // Respect custom status if provided, default to 500
    const statusCode = err.statusCode || err.status || 500;
  
    // Choose safe error message for client
    let message;
    switch (statusCode) {
      case 400:
        message = err.message || 'Bad request.';
        break;
      case 401:
        message = err.message || 'Unauthorized.';
        break;
      case 403:
        message = err.message || 'Forbidden.';
        break;
      case 404:
        message = err.message || 'Resource not found.';
        break;
      default:
        message = err.message || 'An unexpected error occurred.';
    }
  
    // In development, you may want to expose the stack; in production, hide it
    const response = {
      success: false,
      message,
    };
  
    res.status(statusCode).json(response);
  };
  
  module.exports = errorHandler;
  