import express from "express";
import { pool } from "../../db";
import { error } from "node:console";
import { requireAuth } from "../../middleware/requireAuth";

const router = express.Router();


//
//Getting all the users todos
//
router.get("/api/todos", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM todos WHERE user_id = $1 ORDER BY id",
      [req.userId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// Get the currently logged-in user's information
router.get("/api/me", requireAuth, async (req, res) => {
  try {
    // Find the user in PostgreSQL using their ID.
    // req.userId is assigned by the requireAuth middleware.
    const { rows } = await pool.query(
      "SELECT id, username, email FROM users WHERE id = $1",
      [req.userId]
    );

    // Return the user's information.
    // If no user is found, return null instead.
    res.json(rows[0] || null);

  } catch (err) {
    // Display the error in the backend terminal for debugging.
    console.error(err);

    // Send an error response to the frontend.
    res.status(500).json({ error: "Server Error" });
  }
});


//
//Getting the todo of the current day and time deadline
//
router.get("/api/todos/today", requireAuth, async (req, res) => {
  try{
    const { rows } = await pool.query(`
      SELECT * FROM todos
      WHERE user_id = $1
        AND deadline >= CURRENT_DATE
        AND deadline < CURRENT_DATE + INTERVAL '1 day'
      ORDER BY deadline ASC
      `,[req.userId]);
      res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error getting today task"});
  }
});


//
// Getting todos with overdue deadlines
//
router.get("/api/todos/overdue", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM todos
      WHERE user_id = $1 
        AND deadline < CURRENT_TIMESTAMP
        AND done = false
      ORDER BY deadline ASC
    `, [req.userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

//
// Getting upcoming tasks in the todos
//
router.get("/api/todos/upcoming", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT *
       FROM todos
       WHERE user_id = $1
         AND deadline >= CURRENT_DATE + INTERVAL '1 day'
         AND done = false
       ORDER BY deadline ASC`,
      [req.userId]
    );

    res.json(rows);
  } catch (err) {
    console.error("Failed to fetch upcoming tasks:", err);
    res.status(500).json({ error: "Server error" });
  }
});

//
// Getting the completed todos
//
router.get("/api/todos/completed", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM todos
      WHERE user_id = $1
      AND done = true
      ORDER BY deadline DESC
    `, [req.userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


//
// Getting the Pending todos
//
router.get("/api/todos/pending", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM todos
      WHERE user_id = $1
      AND done = false
      ORDER BY deadline DESC
    `, [req.userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

//
//Getting the delegated
//
router.get("/api/todos/delegated", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM todos
      WHERE user_id = $1
      AND cc  IS NOT NULL
      ORDER BY deadline DESC
    `, [req.userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

//
// Getting one task by its ID
//
router.get("/api/todos/:taskId", requireAuth, async (req, res) => {
  try {
    const { taskId } = req.params;

    const { rows } = await pool.query(
      `SELECT *
       FROM todos
       WHERE id = $1
         AND user_id = $2`,
      [taskId, req.userId]
    );

    if (rows.length === 0) {
      res.status(404).json({ error: "Task not found" });
      return;
    }

    res.json(rows[0]);

  } catch (error) {
    console.error("Failed to fetch task:", error);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
