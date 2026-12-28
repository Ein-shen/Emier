
import express from "express";
import multer from "multer";
import { pool } from "../../db";
import { sendTaskEmail } from "./mailer";
import { requireAuth } from "../../middleware/requireAuth";

const router = express.Router();

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 10 * 1024 * 1024 },
});

const HOUR = 60 * 60 * 1000;

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

// Create a new task for the currently logged-in user
router.post("/api/todos", requireAuth, upload.single("pdf"), async (req, res) => {
  try {
    const {
      text,
      deadline,
      email,
      cc = "",
      description = "",
      priority = "Medium",
    } = req.body;

    // Get the CC emails and convert them into an array
    const ccList = String(cc)
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean);

    // Calculate how much time is left before the deadline
    const timeLeft = new Date(deadline).getTime() - Date.now();

    // Check whether the uploaded file has an allowed type
    const invalidFile = req.file && !ALLOWED_TYPES.has(req.file.mimetype);

    // Validate the task information
    if (!text) return void res.status(400).json({ error: "Task title is required" });
    if (!email) return void res.status(400).json({ error: "Email is required" });
    if (!(timeLeft > 0)) return void res.status(400).json({ error: "Deadline must be in the future" });
    if (ccList.length < 1) return void res.status(400).json({ error: "At least 1 CC email is required" });
    if (ccList.length > 10) return void res.status(400).json({ error: "Maximum 10 CC emails allowed" });
    if (invalidFile) return void res.status(400).json({ error: "Only PDF, DOC, and DOCX files are allowed" });

    // Save the uploaded file information
    const file = req.file
      ? { name: req.file.originalname, path: req.file.path }
      : null;

    // Insert the task and associate it with the logged-in user's database ID
    const { rows } = await pool.query(
      `INSERT INTO todos (
        text, done, description, priority, deadline, email,
        cc, file, reminded24h, reminded1h, user_id
      )
       VALUES ($1, false, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        text,
        description,
        priority,
        deadline,
        email,
        ccList,
        file,
        timeLeft <= 24 * HOUR,
        timeLeft <= HOUR,
        req.userId, // PostgreSQL ID of the logged-in user
      ]
    );

    // Send an email notification for the new task
    let emailSent = true;

    await sendTaskEmail(rows[0], "New task").catch((err) => {
      console.error(err);
      emailSent = false;
    });

    // Return the newly created task
    res.status(201).json({ ...rows[0], emailSent });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
