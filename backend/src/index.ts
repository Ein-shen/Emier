import express from "express";
import cors from "cors";

type Todo = { id: number; text: string; done: boolean };

const app = express();
app.use(cors());
app.use(express.json());

let todos: Todo[] = [];

app.get("/api/todos", (_req, res) => {
  res.json(todos);
});

app.post("/api/todos", (req, res) => {
  const todo: Todo = { id: Date.now(), text: req.body.text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

app.patch("/api/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id === Number(req.params.id));
  if (!todo) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  todo.done = !todo.done;
  res.json(todo);
});

app.delete("/api/todos/:id", (req, res) => {
  todos = todos.filter(t => t.id !== Number(req.params.id));
  res.status(204).end();
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
