
import express from "express";
import { db } from "../../firebase";

const router = express.Router();

// DELETE a todo using its ID
router.delete("/api/todos/:id", async (req, res) => {
  try {
    await db.collection("todos").doc(req.params.id).delete();

    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
