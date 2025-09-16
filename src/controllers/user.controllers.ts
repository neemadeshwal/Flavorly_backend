import { success } from "zod";
import { asyncErrorHandler } from "../middleware/error.middleware";
import { User } from "../models/auth/user.model";
import ErrorHandler from "../utils/errorHandler";
import { Request, Response, NextFunction } from "express";

export const newUser = asyncErrorHandler(
  async (req: Request, res: Response, next) => {
    const { firstname, lastname, phoneNumber, email, uid, photoUrl } = req.body;

    if (!email || !uid) {
      return next(new ErrorHandler("please provide required credential", 400));
    }

    const userExist = await User.findOne({
      email,
    });

    if (userExist) {
      return res
        .status(200)
        .json({ success: false, message: "email is already used" });
    }

    const data = {
      firstname,
      lastname: lastname ?? "",
      email,
      phoneNumber: phoneNumber ?? "",
      uid,
      photoUrl: photoUrl ?? "",
    };

    const user = await User.create(data);

    return res.status(200).json({
      success: true,
      message: "Welcome",
      user,
    });
  }
);

export const userExist = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    console.log("user exist");
    const { email } = req.query;

    console.log(email, "email");

    const user = await User.findOne({ email });
    console.log(user, "user");
    if (user) {
      return res.status(400).json({
        success: false,
        message: "User already exist.",
        data: user,
      });
    } else {
      return res.status(200).json({
        success: true,
        message: "User donot exist.Proceed with signup.",
      });
    }
  }
);

export const getUser = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { uid } = req.params;

    const user = await User.findOne({ uid });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      data: user,
    });
  }
);

export const updateUserDetail = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      throw next(new ErrorHandler("Unauthorized request", 401));
    }

    const { uid } = req.params;
    console.log(uid, "uid");
    const userExist = await User.findOne({ uid });

    if (!userExist) {
      throw next(new ErrorHandler("User donot exist", 404));
    }

    const { firstname, lastname, bio, phoneNumber } = req.body;

    const updateObj: any = {};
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

    const updatedUser = await User.findByIdAndUpdate(userExist._id, updateObj, {
      new: true,
      runValidators: true,
    });

    console.log(updatedUser, "updateduser");

    res.status(200).json({
      success: true,
      message: "User detail updated successfully",
      updatedUser,
    });
  }
);
