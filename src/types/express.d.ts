// types/express.d.ts or types/index.d.ts
import { Request } from "express";

declare global {
  namespace Express {
    interface Request {
      user?: any; // or use a more specific type like User
    }
  }
}
