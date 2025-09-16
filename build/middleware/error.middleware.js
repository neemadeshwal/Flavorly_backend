"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncErrorHandler = exports.errorMiddleware = void 0;
const errorHandler_1 = __importDefault(require("../utils/errorHandler"));
const errorMiddleware = (err, req, res, next) => {
    console.error("Error occured", err);
    if (err instanceof errorHandler_1.default) {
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
exports.errorMiddleware = errorMiddleware;
const asyncErrorHandler = (func) => (req, res, next) => {
    return Promise.resolve(func(req, res, next)).catch(next);
};
exports.asyncErrorHandler = asyncErrorHandler;
