import express from "express";
import { pool } from "../../db";
import { error } from "node:console";

const router = express.Router();


//
//Getting all the users todos
//
router.get("/api/todos", async (_req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM todos ORDER BY id");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

//
// Getting the users information
//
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

//
//Getting the todo of the current day and time deadline
//
router.get("/api/todos/today", async (_req, res) => {
  try{
    const { rows } = await pool.query(`
      SELECT * FROM todos
      WHERE deadline >= CURRENT_DATE
        AND deadline < CURRENT_DATE + INTERVAL '1 day'
      ORDER BY deadline ASC
      `);
      res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error"});
  }
});


//
// Getting todos with overdue deadlines
//
router.get("/api/todos/overdue", async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM todos
      WHERE deadline < CURRENT_TIMESTAMP
        AND done = false
      ORDER BY deadline ASC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

//
// Getting upcoming tasks in the todos
//
router.get("/api/todos/upcoming", async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM todos
      WHERE deadline >= CURRENT_DATE + INTERVAL '1 day'
        AND done = false
      ORDER BY deadline ASC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

//
// Getting the completed todos
//
router.get("/api/todos/completed", async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM todos
      WHERE done = true
      ORDER BY deadline DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


//
// Getting the Pending todos
//
router.get("/api/todos/completed", async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM todos
      WHERE done = false
      ORDER BY deadline DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

//
//Getting the delegated
//

export default router;