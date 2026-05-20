import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

const PRIORITIES = ["low", "medium", "high"];

export default function AddTaskForm({ columnId, onClose }) {
  const { addTask } = useTaskContext();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [tagsInput, setTagsInput] = useState("");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }
    const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
    addTask({ title: title.trim(), description, priority, tags, deadline }, columnId);
    onClose();
  };

  return (
    <div className="bg-white border-2 border-ink rounded-lg p-4 shadow-card">
      <h4
        className="font-bold text-sm mb-3 text-ink"
        style={{ fontFamily: "'Syne', sans-serif" }}
      >
        New Task
      </h4>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          autoFocus
          type="text"
          placeholder="Task title *"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError(""); }}
          className="border-2 border-ink rounded px-3 py-2 text-sm focus:outline-none focus:border-accent bg-paper"
        />
        {error && <p className="text-red-500 text-xs">{error}</p>}

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="border-2 border-ink rounded px-3 py-2 text-sm focus:outline-none focus:border-accent bg-paper resize-none"
        />

        <div className="flex gap-2">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="flex-1 border-2 border-ink rounded px-2 py-2 text-sm bg-paper focus:outline-none focus:border-accent"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p.charAt(0).toUpperCase() + p.slice(1)} Priority
              </option>
            ))}
          </select>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="flex-1 border-2 border-ink rounded px-2 py-2 text-sm bg-paper focus:outline-none focus:border-accent"
          />
        </div>

        <input
          type="text"
          placeholder="Tags: design, bug, frontend"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          className="border-2 border-ink rounded px-3 py-2 text-sm focus:outline-none focus:border-accent bg-paper"
        />

        <div className="flex gap-2 mt-1">
          <button
            type="submit"
            className="flex-1 bg-accent text-white font-semibold text-sm py-2 rounded border-2 border-ink hover:bg-accentHover transition-colors"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Add Task
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm border-2 border-ink rounded hover:bg-sand transition-colors font-semibold"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}