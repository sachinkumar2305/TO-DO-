import { Request, Response, NextFunction } from "express";
import ErrorLog from "../models/ErrorLog";

export interface AuthRequest extends Request {
  userId?: string;
}

interface CustomError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

const errorHandler = async (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  // Log error to MongoDB
  try {
    const userId = (req as AuthRequest).userId;
    await ErrorLog.create({
      message,
      stack: err.stack,
      statusCode,
      path: req.path,
      method: req.method,
      userId: userId || undefined,
    });
  } catch (logError) {
    console.error("Failed to log error to database:", logError);
  }

  // Send response
  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

export default errorHandler;
