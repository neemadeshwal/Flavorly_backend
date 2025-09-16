import mongoose from "mongoose";

import { MONGODB_URL } from "../constants";

export async function connectDb() {
  try {
    if (!MONGODB_URL) {
      throw new Error("Url is not defined");
    }
    await mongoose.connect(MONGODB_URL);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}
