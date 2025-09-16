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
exports.getUid = exports.firebase = void 0;
const firebase_admin_1 = __importDefault(require("firebase-admin"));
const constants_1 = require("../constants");
const auth_1 = require("firebase-admin/auth");
const config = {
    credential: firebase_admin_1.default.credential.cert({
        projectId: constants_1.PROJECT_ID,
        privateKey: constants_1.PRIVATE_KEY,
        clientEmail: constants_1.CLIENT_EMAIL,
    }),
};
exports.firebase = firebase_admin_1.default.apps.length
    ? firebase_admin_1.default.app()
    : firebase_admin_1.default.initializeApp(config);
const getUid = (authToken) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(authToken, "auth token token");
        const decodedToken = yield (0, auth_1.getAuth)().verifyIdToken(authToken);
        console.log(decodedToken, "decoded token");
        if (decodedToken) {
            return { authenticated: true, uid: decodedToken.uid };
        }
        return { authenticated: false, uid: "" };
    }
    catch (error) {
        console.log(error, "an error occurfed");
        return { authenticated: false, uid: "" };
    }
});
exports.getUid = getUid;
