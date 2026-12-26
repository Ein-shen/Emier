import express from "express";
import { pool } from "../../db";
import { error } from "node:console";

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


router.get("/api/users", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, username, email FROM users WHERE id = 1"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

export default router;