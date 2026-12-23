import "dotenv/config";
import express from "express";
import cors from "cors";

import authRouter from "./src/routes/auth";
import getRouter from "./src/routes/get";
import postRouter from "./src/routes/post";
import putRouter from "./src/routes/put";
import deleteRouter from "./src/routes/delete";
import { startReminders } from "./src/routes/reminders";

const app = express();
app.use(cors());
app.use(express.json());
app.use(authRouter, getRouter, postRouter, putRouter, deleteRouter);

app.get("/", (_req, res) => {
  res.send("API is running");
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
  startReminders();
});