"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const recipe_routes_1 = __importDefault(require("./routes/recipe.routes"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const error_middleware_1 = require("./middleware/error.middleware");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/api/v1/recipe", recipe_routes_1.default);
app.use("/api/v1/auth", auth_routes_1.default);
app.get("/", (req, res) => {
    res.status(200).send("Server is upto date. ");
});
app.use((req, res) => {
    res.status(404).json({ error: "Not found", message: "api not found." });
});
app.use(error_middleware_1.errorMiddleware);
exports.default = app;
