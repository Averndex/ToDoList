const express = require("express");
const fs = require("fs-extra");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const DB_FILE = "./data.json";


app.get("/api/todos", async (req, res) => {
  const db = await fs.readJson(DB_FILE);
  res.json(db.todos);
});


app.post("/api/todos", async (req, res) => {
  const db = await fs.readJson(DB_FILE);

  const newTodo = {
    id: Date.now(),
    title: req.body.title,
    done: false
  };

  db.todos.push(newTodo);
  await fs.writeJson(DB_FILE, db, { spaces: 2 });

  res.json(newTodo);
});


app.patch("/api/todos/:id", async (req, res) => {
  const db = await fs.readJson(DB_FILE);
  const id = Number(req.params.id);

  const todo = db.todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ error: "Not found" });

  todo.done = !todo.done;
  await fs.writeJson(DB_FILE, db, { spaces: 2 });

  res.json(todo);
});


app.delete("/api/todos/:id", async (req, res) => {
  const db = await fs.readJson(DB_FILE);
  const id = Number(req.params.id);

  db.todos = db.todos.filter(t => t.id !== id);
  await fs.writeJson(DB_FILE, db, { spaces: 2 });

  res.json({ success: true });
});

app.listen(300, () => console.log("Server started: http://localhost:3000"));
