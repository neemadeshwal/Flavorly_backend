"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controllers_1 = require("../controllers/user.controllers");
const auth_middleware_1 = require("../middleware/auth.middleware");
const authRouter = express_1.default.Router();
authRouter.get("/userDetails/:uid", auth_middleware_1.authenticated, user_controllers_1.getUser);
authRouter.get("/userExist", user_controllers_1.userExist);
authRouter.post("/new", auth_middleware_1.newUserOnly, user_controllers_1.newUser);
authRouter.patch("/userDetails/:uid", auth_middleware_1.authenticated, user_controllers_1.updateUserDetail);
exports.default = authRouter;
