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
exports.updateUserDetail = exports.getUser = exports.userExist = exports.newUser = void 0;
const error_middleware_1 = require("../middleware/error.middleware");
const user_model_1 = require("../models/auth/user.model");
const errorHandler_1 = __importDefault(require("../utils/errorHandler"));
exports.newUser = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { firstname, lastname, phoneNumber, email, uid, photoUrl } = req.body;
    if (!email || !uid) {
        return next(new errorHandler_1.default("please provide required credential", 400));
    }
    const userExist = yield user_model_1.User.findOne({
        email,
    });
    if (userExist) {
        return res
            .status(200)
            .json({ success: false, message: "email is already used" });
    }
    const data = {
        firstname,
        lastname: lastname !== null && lastname !== void 0 ? lastname : "",
        email,
        phoneNumber: phoneNumber !== null && phoneNumber !== void 0 ? phoneNumber : "",
        uid,
        photoUrl: photoUrl !== null && photoUrl !== void 0 ? photoUrl : "",
    };
    const user = yield user_model_1.User.create(data);
    return res.status(200).json({
        success: true,
        message: "Welcome",
        user,
    });
}));
exports.userExist = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("user exist");
    const { email } = req.query;
    console.log(email, "email");
    const user = yield user_model_1.User.findOne({ email });
    console.log(user, "user");
    if (user) {
        return res.status(400).json({
            success: false,
            message: "User already exist.",
            data: user,
        });
    }
    else {
        return res.status(200).json({
            success: true,
            message: "User donot exist.Proceed with signup.",
        });
    }
}));
exports.getUser = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { uid } = req.params;
    const user = yield user_model_1.User.findOne({ uid });
    if (!user) {
        return res
            .status(404)
            .json({ success: false, message: "User not found" });
    }
    return res.status(200).json({
        success: true,
        data: user,
    });
}));
exports.updateUserDetail = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        throw next(new errorHandler_1.default("Unauthorized request", 401));
    }
    const { uid } = req.params;
    console.log(uid, "uid");
    const userExist = yield user_model_1.User.findOne({ uid });
    if (!userExist) {
        throw next(new errorHandler_1.default("User donot exist", 404));
    }
    const { firstname, lastname, bio, phoneNumber } = req.body;
    const updateObj = {};
    if (firstname) {
        updateObj.firstname = firstname;
    }
    if (lastname) {
        updateObj.lastname = lastname;
    }
    if (bio) {
        updateObj.bio = bio;
    }
    if (phoneNumber) {
        updateObj.phoneNumber = phoneNumber;
    }
    const updatedUser = yield user_model_1.User.findByIdAndUpdate(userExist._id, updateObj, {
        new: true,
        runValidators: true,
    });
    console.log(updatedUser, "updateduser");
    res.status(200).json({
        success: true,
        message: "User detail updated successfully",
        updatedUser,
    });
}));
