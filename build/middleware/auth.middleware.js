"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.newUserOnly = exports.authenticated = void 0;
const errorHandler_1 = __importDefault(require("../utils/errorHandler"));
const error_middleware_1 = require("./error.middleware");
const firebase_1 = require("../db/firebase");
const user_model_1 = require("../models/auth/user.model");
exports.authenticated = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const authToken = ((_a = req.cookies) === null || _a === void 0 ? void 0 : _a.accessToken) ||
        ((_b = req.header("Authorization")) === null || _b === void 0 ? void 0 : _b.replace("Bearer ", ""));
    if (!authToken)
        return next(new errorHandler_1.default("Token not present", 401));
    if (typeof authToken !== "string") {
        return next(new errorHandler_1.default("Token is not string", 401));
    }
    const verifyAuth = yield (0, firebase_1.getUid)(authToken);
    if (verifyAuth.uid.length < 1)
        return next(new errorHandler_1.default("Token is invalid", 401));
    const user = yield user_model_1.User.findOne({ uid: verifyAuth.uid });
    if (!user) {
        return res.json({
            success: false,
            errorType: "No_User",
            message: "User doesn't exist.",
        });
    }
    req.user = user;
    next();
}));
exports.newUserOnly = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const authToken = ((_a = req.cookies) === null || _a === void 0 ? void 0 : _a.accessToken) ||
        ((_b = req.header("Authorization")) === null || _b === void 0 ? void 0 : _b.replace("Bearer ", " ").trimStart());
    if (!authToken)
        return next(new errorHandler_1.default("Token not present", 401));
    if (typeof authToken !== "string") {
        return next(new errorHandler_1.default("Token is not the string", 401));
    }
    const verifyAuth = yield (0, firebase_1.getUid)(authToken);
    if (verifyAuth.uid.length < 1)
        return next(new errorHandler_1.default("token is invalid", 401));
    next();
}));
