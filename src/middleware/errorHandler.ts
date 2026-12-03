import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    status: "failed",
    message: error.message || "Something went wrong",
    stackTrace: process.env.NODE_ENV === "production" ? undefined : error.stack,
  });
};
