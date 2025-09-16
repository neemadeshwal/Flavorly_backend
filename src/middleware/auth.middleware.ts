import { getAuth } from "firebase-admin/auth";
import ErrorHandler from "../utils/errorHandler";
import { asyncErrorHandler } from "./error.middleware";
import { getUid } from "../db/firebase";
import { User } from "../models/auth/user.model";

export const authenticated = asyncErrorHandler(async (req, res, next) => {
  const authToken =
    req.cookies?.accessToken ||
    req.header("Authorization")?.replace("Bearer ", "");

  if (!authToken) return next(new ErrorHandler("Token not present", 401));

  if (typeof authToken !== "string") {
    return next(new ErrorHandler("Token is not string", 401));
  }

  const verifyAuth = await getUid(authToken);

  if (verifyAuth.uid.length < 1)
    return next(new ErrorHandler("Token is invalid", 401));

  const user = await User.findOne({ uid: verifyAuth.uid });

  if (!user) {
    return res.json({
      success: false,
      errorType: "No_User",
      message: "User doesn't exist.",
    });
  }
  req.user = user;
  next();
});

export const newUserOnly = asyncErrorHandler(async (req, res, next) => {
  const authToken =
    req.cookies?.accessToken ||
    req.header("Authorization")?.replace("Bearer ", " ").trimStart();
  if (!authToken) return next(new ErrorHandler("Token not present", 401));
  if (typeof authToken !== "string") {
    return next(new ErrorHandler("Token is not the string", 401));
  }

  const verifyAuth = await getUid(authToken);

  if (verifyAuth.uid.length < 1)
    return next(new ErrorHandler("token is invalid", 401));

  next();
});
