import express from "express";
import { pool } from "../../db";

const router = express.Router();

router.get("/api/todos", async (_req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM todos ORDER BY id");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;