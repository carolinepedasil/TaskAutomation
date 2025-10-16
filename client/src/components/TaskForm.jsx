import React, { useState } from "react";
import { api } from "../services/api.js";

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/tasks", { title, notes });
      setTitle("");
      setNotes("");
      window.dispatchEvent(new Event("tasks:refresh"));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create task");
    }
  };

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 8, marginTop: 16 }}>
      <div className="row">
        <input
          placeholder="Task title (required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <button type="submit" className="primary">Add</button>
      </div>
      <textarea
        rows="3"
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      {error && <div style={{ color: "crimson" }}>{error}</div>}
    </form>
  );
}
