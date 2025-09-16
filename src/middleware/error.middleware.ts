import { NextFunction, Request, Response } from "express";

import ErrorHandler from "../utils/errorHandler";
import { ControllerType } from "../types/index";

export const errorMiddleware = (
  err: ErrorHandler | Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("Error occured", err);

  if (err instanceof ErrorHandler) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // mongoose Cast error
  if (err.name === "CastError") {
    return res.status(400).json({});
  }

  return res.status(500).json({
    success: false,
    message: err.message || "An expected error occured during the operation. ",
  });
};

export const asyncErrorHandler =
  (func: ControllerType) =>
  (req: Request, res: Response, next: NextFunction) => {
    return Promise.resolve(func(req, res, next)).catch(next);
  };
