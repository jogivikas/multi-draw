import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

export function middleware(req: Request, res: Response, next: NextFunction) {
  // Your middleware logic
  const token = req.headers["authorization"] ?? "";

  const decode = jwt.verify(token, JWT_SECRET);
  if (decode) {
    //@ts-ignore
    req.userId = decode.userId;
    next();
  } else {
    res.status(403).json({ message: "not authenticated" });
  }
}
