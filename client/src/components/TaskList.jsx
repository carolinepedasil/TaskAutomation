import React, { useEffect, useState } from "react";
import { api } from "../services/api.js";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  const load = async () => {
    const { data } = await api.get("/tasks");
    setTasks(data);
  };

  useEffect(() => {
    load();
    const handler = () => load();
    window.addEventListener("tasks:refresh", handler);
    return () => window.removeEventListener("tasks:refresh", handler);
  }, []);

  const toggleDone = async (t) => {
    const { data } = await api.patch(`/tasks/${t._id}`, { done: !t.done });
    setTasks((prev) => prev.map((x) => (x._id === t._id ? data : x)));
  };

  const saveTitle = async (t, newTitle) => {
    const { data } = await api.patch(`/tasks/${t._id}`, { title: newTitle });
    setTasks((prev) => prev.map((x) => (x._id === t._id ? data : x)));
  };

  const saveNotes = async (t, newNotes) => {
    const { data } = await api.patch(`/tasks/${t._id}`, { notes: newNotes });
    setTasks((prev) => prev.map((x) => (x._id === t._id ? data : x)));
  };

  const remove = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((x) => x._id !== id));
  };

  return (
    <div className="list">
      {tasks.map((t) => (
        <TaskItem
          key={t._id}
          task={t}
          onToggle={() => toggleDone(t)}
          onSaveTitle={(val) => saveTitle(t, val)}
          onSaveNotes={(val) => saveNotes(t, val)}
          onRemove={() => remove(t._id)}
        />
      ))}
      {tasks.length === 0 && <div className="small">No tasks yet. Add one above.</div>}
    </div>
  );
}

function TaskItem({ task, onToggle, onSaveTitle, onSaveNotes, onRemove }) {
  const [editTitle, setEditTitle] = useState(task.title);
  const [editNotes, setEditNotes] = useState(task.notes);

  return (
    <div className="card">
      <div className="flex">
        <input type="checkbox" checked={task.done} onChange={onToggle} />
        <input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={() => editTitle !== task.title && onSaveTitle(editTitle)}
        />
        <span className="space" />
        <button className="ghost" onClick={onRemove}>Delete</button>
      </div>
      <textarea
        rows="2"
        value={editNotes}
        onChange={(e) => setEditNotes(e.target.value)}
        onBlur={() => editNotes !== task.notes && onSaveNotes(editNotes)}
      />
      <div className="small">
        Created: {new Date(task.createdAt).toLocaleString()} • Updated: {new Date(task.updatedAt).toLocaleString()}
      </div>
    </div>
  );
}
