import express from "express";
import {
  getUser,
  newUser,
  updateUserDetail,
  userExist,
} from "../controllers/user.controllers";
import { authenticated, newUserOnly } from "../middleware/auth.middleware";

const authRouter = express.Router();

authRouter.get("/userDetails/:uid", authenticated, getUser);

authRouter.get("/userExist", userExist);

authRouter.post("/new", newUserOnly, newUser);

authRouter.patch("/userDetails/:uid", authenticated, updateUserDetail);

export default authRouter;
