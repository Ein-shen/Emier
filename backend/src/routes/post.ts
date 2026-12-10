import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import { pool } from "../../db";
import { db } from "../../firebase";

const router = express.Router();


const app = express();

app.use(cors());
app.use(express.json());




app.post("/api/todos", async (req, res) => {
  try {
    const data = { text: req.body.text, done: false };
    const ref = await db.collection("todos").add(data);
    res.status(201).json({ id: ref.id, ...data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;