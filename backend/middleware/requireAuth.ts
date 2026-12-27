import { Request, Response, NextFunction } from "express";
import { auth } from "../src/routes/firebaseAdmin";



// require auth prohibits others user access other datas
export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "Unauthorized. No token provided." });
      return;
    }

    const token = authHeader.split(" ")[1];

    const decodedToken = await auth.verifyIdToken(token);

    req.user = decodedToken;

    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid or expired token." });
  }
};