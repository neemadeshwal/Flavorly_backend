"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLIENT_EMAIL = exports.PRIVATE_KEY = exports.PROJECT_ID = exports.PORT = exports.MONGODB_URL = void 0;
require("dotenv");
exports.MONGODB_URL = process.env.MONGODB_URL;
exports.PORT = process.env.PORT;
exports.PROJECT_ID = process.env.FIREBASE_PROJECT_ID;
exports.PRIVATE_KEY = JSON.parse(process.env.FIREBASE_PRIVATE_KEY || "").private_key;
exports.CLIENT_EMAIL = process.env.FIREBASE_CLIENT_EMAIL;
