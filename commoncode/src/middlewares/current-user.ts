import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// create a interface for what precisely the payload object will look like
interface UserPayload {
  id: string;
  email: string;
}

// Augment the Request interface to include a currentUser property
declare global {
  namespace Express {
    interface Request {
      currentUser?: UserPayload; // may or may not be defined
    }
  }
}

export const currentUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.session?.jwt) {
    return next();
  }

  try {
    const payload = jwt.verify(
      req.session.jwt,
      process.env.JWT_KEY!
    ) as UserPayload;
    req.currentUser = payload;
  } catch (err) {}

  next();
};
