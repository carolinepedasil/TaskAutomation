import Task from "../models/Task.js";

// GET /api/tasks
export const list = async (_req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
};

// POST /api/tasks
export const create = async (req, res) => {
  const { title, notes } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Title is required" });
  }
  const t = await Task.create({ title: title.trim(), notes: notes || "" });
  res.status(201).json(t);
};

// PATCH /api/tasks/:id
export const update = async (req, res) => {
  const { id } = req.params;
  const { title, notes, done } = req.body;
  const t = await Task.findByIdAndUpdate(
    id,
    { ...(title !== undefined && { title }), ...(notes !== undefined && { notes }), ...(done !== undefined && { done }) },
    { new: true }
  );
  if (!t) return res.status(404).json({ message: "Task not found" });
  res.json(t);
};

// DELETE /api/tasks/:id
export const remove = async (req, res) => {
  const { id } = req.params;
  const t = await Task.findByIdAndDelete(id);
  if (!t) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted", id });
};
