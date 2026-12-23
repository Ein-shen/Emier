import express from "express";
import { pool } from "../../db";

const router = express.Router();

router.patch("/api/todos/:id", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "UPDATE todos SET done = NOT done WHERE id = $1 RETURNING *",
      [req.params.id]
    );
    if (!rows[0]) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;