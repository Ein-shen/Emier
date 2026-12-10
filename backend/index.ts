import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import { pool } from "./db";
import { db } from "./firebase";
 


import deleteRouter from "./src/routes/delete";
import getRouter from "./src/routes/get";
import putRouter from "./src/routes/put";
import postRouter from "./src/routes/post";
import authRouter from "./src/routes/auth";

const app = express();

app.use(cors());
app.use(express.json());

// Register DELETE routes
app.use(deleteRouter);
app.use(getRouter);
app.use(postRouter);
app.use(putRouter);
app.use(authRouter);

app.get("/", (_req, res) => {
  res.send("API is running");
});

app.get("/api/todos", async (_req, res) => {
  try {
    const snap = await db.collection("todos").get();
    const todos = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});



app.patch("/api/todos/:id", async (req, res) => {
  try {
    const ref = db.collection("todos").doc(req.params.id as string);
    const doc = await ref.get();
    if (!doc.exists) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    const done = !doc.data()!.done;
    await ref.update({ done });
    res.json({ id: doc.id, ...doc.data(), done });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});



app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});