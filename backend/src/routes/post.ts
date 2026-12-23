import express from "express";
import multer from "multer";
import { pool } from "../../db";
import { sendTaskEmail } from "./mailer";

const router = express.Router();
const upload = multer({ dest: "uploads/", limits: { fileSize: 10 * 1024 * 1024 } });
const HOUR = 60 * 60 * 1000;

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

router.post("/api/todos", upload.single("pdf"), async (req, res) => {
  try {
    const { text, deadline, email, cc = "", description = "", priority = "Medium" } = req.body;
    const ccList = String(cc).split(",").map((e) => e.trim()).filter(Boolean);
    const timeLeft = new Date(deadline).getTime() - Date.now();
    const invalidFile = req.file && !ALLOWED_TYPES.has(req.file.mimetype);

    if (!text) return void res.status(400).json({ error: "Task title is required" });
    if (!email) return void res.status(400).json({ error: "Email is required" });
    if (!(timeLeft > 0)) return void res.status(400).json({ error: "Deadline must be in the future" });
    if (ccList.length < 1) return void res.status(400).json({ error: "At least 1 CC email is required" });
    if (ccList.length > 10) return void res.status(400).json({ error: "Maximum 10 CC emails allowed" });
    if (invalidFile) return void res.status(400).json({ error: "Only PDF, DOC, and DOCX files are allowed" });

    const file = req.file ? { name: req.file.originalname, path: req.file.path } : null;
    const { rows } = await pool.query(
      `INSERT INTO todos (text, done, description, priority, deadline, email, cc, file, reminded24h, reminded1h)
       VALUES ($1, false, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [text, description, priority, deadline, email, ccList, file, timeLeft <= 24 * HOUR, timeLeft <= HOUR]
    );

    let emailSent = true;
    await sendTaskEmail(rows[0], "New task").catch((err) => {
      console.error(err);
      emailSent = false;
    });

    res.status(201).json({ ...rows[0], emailSent });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;