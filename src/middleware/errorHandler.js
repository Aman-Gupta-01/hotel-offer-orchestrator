export const errorHandler = (error, req, res, next) => {
  const statusCode = error.statusCode || 500;

  return res.status(statusCode).json({
    status: "failed",
    message: error.message || "Something went wrong",
    stackTrace: process.env.NODE_ENV === "production" ? undefined : error.stack,
  });
};
