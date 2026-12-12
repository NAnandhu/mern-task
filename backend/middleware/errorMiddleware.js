export const notFound = (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found', error: `${req.originalUrl} does not exist` });
};

export const errorMiddleware = (error, req, res, next) => {
  const status = error.statusCode || 500;
  res.status(status).json({
    success: false,
    message: error.publicMessage || 'Request failed',
    error: error.message || 'Internal server error'
  });
};
