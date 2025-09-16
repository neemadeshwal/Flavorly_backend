import express, { Request, Response } from "express";
import RecipeRouter from "./routes/recipe.routes";
import authRouter from "./routes/auth.routes";
import { errorMiddleware } from "./middleware/error.middleware";
import cors from "cors";
const app = express();

app.use(express.json());
app.use("/api/v1/recipe", RecipeRouter);

app.use("/api/v1/auth", authRouter);
app.get("/", (req: Request, res: Response) => {
  res.status(200).send("Server is upto date. ");
});
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Not found", message: "api not found." });
});

app.use(errorMiddleware);

export default app;
