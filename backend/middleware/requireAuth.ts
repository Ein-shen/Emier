
import type { Request, Response, NextFunction } from "express";
import { auth } from "../src/routes/firebaseAdmin";
import { pool } from "../db";

// Protect API routes and identify the logged-in user
export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get the Firebase token from the request header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "No authentication token provided" });
      return;
    }

    // Extract the actual token
    const token = authHeader.split(" ")[1];

    // Verify the token using Firebase Admin
    const decodedToken = await auth.verifyIdToken(token);

    // Find the user's PostgreSQL ID using their Firebase UID
    const { rows } = await pool.query(
      "SELECT id FROM users WHERE firebase_uid = $1",
      [decodedToken.uid]
    );

    // Stop if the user does not exist in PostgreSQL
    if (rows.length === 0) {
      res.status(401).json({ error: "User not found in database" });
      return;
    }

    // Save the Firebase user and PostgreSQL ID in the request
    req.user = decodedToken;
    req.userId = rows[0].id;

    // Continue to the requested API route
    next();

  } catch (error) {
    console.error("Authentication error:", error);
    res.status(401).json({ error: "Invalid or expired token" });
  }
};
