import "dotenv";
export const MONGODB_URL = process.env.MONGODB_URL;

export const PORT = process.env.PORT!;

export const PROJECT_ID = process.env.FIREBASE_PROJECT_ID;

export const { private_key: PRIVATE_KEY } = JSON.parse(
  process.env.FIREBASE_PRIVATE_KEY || ""
);

export const CLIENT_EMAIL = process.env.FIREBASE_CLIENT_EMAIL;
