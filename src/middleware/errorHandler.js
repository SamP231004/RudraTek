/**
 * AppError — operational errors with an HTTP status code.
 * Throwing an AppError in any service or controller will be caught
 * by the global errorHandler and returned as a structured JSON response.
 */
class AppError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.isOperational = true;

    // Preserve stack trace (V8 only)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}

/**
 * Global Express error-handling middleware.
 * Must be registered LAST in app.js (after all routes).
 *
 * Handles:
 *  - AppError (operational): returns the exact message + status
 *  - Unknown errors: returns a generic 500 (hides internals in production)
 */
const errorHandler = (err, req, res, next) => {
  // Log every error server-side for observability
  console.error(`[${new Date().toISOString()}] ${err.name || 'Error'}: ${err.message}`, {
    path: req.path,
    method: req.method,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });

  // Operational errors — safe to expose to the client
  if (err.isOperational) {
    return res.status(err.status).json({
      success: false,
      error: err.message,
    });
  }

  // Supabase / Postgres constraint errors
  if (err.code === '23505') {
    return res.status(409).json({
      success: false,
      error: 'A record with that value already exists.',
    });
  }

  // JWT library errors (shouldn't reach here normally, but as a safety net)
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired token.',
    });
  }

  // Unknown / programmer errors — hide details in production
  return res.status(500).json({
    success: false,
    error:
      process.env.NODE_ENV === 'development'
        ? err.message
        : 'An unexpected error occurred. Please try again later.',
  });
};

module.exports = { errorHandler, AppError };
