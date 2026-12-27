
import express from "express";
import bcrypt from "bcrypt";
import { pool } from "../../db";
import { auth } from "./firebaseAdmin";

const router = express.Router();

// Signup using email and password
router.post("/api/auth/signup", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    const { rows } = await pool.query(
      `INSERT INTO users (username, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, email`,
      [username, email, hash]
    );

    res.status(201).json(rows[0]);
  } catch (err: any) {
    if (err.code === "23505") {
      res.status(409).json({ error: "Username or email already taken" });
      return;
    }

    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Login using email and password
router.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const { rows } = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    const user = rows[0];

    if (!user || !user.password_hash ||
        !(await bcrypt.compare(password, user.password_hash))) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Login using Google / Firebase Authentication
router.post("/api/auth/google", async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      res.status(400).json({ error: "Firebase ID token is required" });
      return;
    }

    // Verify the token using Firebase Admin
    const decodedToken = await auth.verifyIdToken(idToken);

    const firebaseUid = decodedToken.uid;
    const email = decodedToken.email;
    const username =
      decodedToken.name || email?.split("@")[0] || "User";
    const photoUrl = decodedToken.picture || null;

    if (!email) {
      res.status(400).json({ error: "Google account email is required" });
      return;
    }

    // Insert new user or update existing Firebase user
    const { rows } = await pool.query(
      `INSERT INTO users (firebase_uid, username, email, photo_url)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (firebase_uid)
       DO UPDATE SET
         username = EXCLUDED.username,
         email = EXCLUDED.email,
         photo_url = EXCLUDED.photo_url
       RETURNING id, username, email, photo_url, firebase_uid`,
      [firebaseUid, username, email, photoUrl]
    );

    res.json(rows[0]);
  } catch (err) {
    console.error("Google authentication error:", err);
    res.status(401).json({ error: "Google authentication failed" });
  }
});

export default router;
