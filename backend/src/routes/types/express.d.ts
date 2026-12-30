// Import Express so we can extend its existing Request type.
import "express";

// Import the type of user information returned by Firebase after token verification.
import type { DecodedIdToken } from "firebase-admin/auth";

// Extend Express's built-in Request type globally.
declare global {
  namespace Express {
    interface Request {
      // Stores the verified Firebase user information.
      // Example: Firebase UID, email, and other account details.
      user?: DecodedIdToken;

      // Stores the user's ID from our PostgreSQL users table.
      // We use this ID to identify which tasks belong to the logged-in user.
      userId?: number;
    }
  }
}

// Makes this file a TypeScript module so the global declaration works correctly.
export {};