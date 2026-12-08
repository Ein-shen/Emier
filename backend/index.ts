import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import { pool } from "./db";
import { db } from "./firebase";
 


import deleteRouter from "./src/routes/delete";
import getRouter from "./src/routes/get";
import putRouter from "./src/routes/put";
import postRouter from "./src/routes/post";

const app = express();

app.use(cors());
app.use(express.json());

// Register DELETE routes
app.use(deleteRouter);
app.use(getRouter);
app.use(postRouter);
app.use(putRouter);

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



// app.post("/api/auth/signup", async (req, res) => {
//   const { username, email, password } = req.body;
//   if (!username || !email || !password) {
//     res.status(400).json({ error: "All fields are required" });
//     return;
//   }
//   try {
//     const hash = await bcrypt.hash(password, 10);
//     const { rows } = await pool.query(
//       "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email",
//       [username, email, hash]
//     );
//     res.status(201).json(rows[0]);
//   } catch (err: any) {
//     if (err.code === "23505") {
//       res.status(409).json({ error: "Username or email already taken" });
//       return;
//     }
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// app.post("/api/auth/login", async (req, res) => {
//   const { email, password } = req.body;
//   try {
//     const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
//     const user = rows[0];
//     if (!user || !(await bcrypt.compare(password, user.password_hash))) {
//       res.status(401).json({ error: "Invalid email or password" });
//       return;
//     }
//     res.json({ id: user.id, username: user.username, email: user.email });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});