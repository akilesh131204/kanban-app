import React, { useState, useEffect } from "react";
import { useTaskContext } from "../context/TaskContext";

const PRIORITIES = ["low", "medium", "high"];
const STATUSES = [
  { id: "todo", label: "To Do" },
  { id: "inprogress", label: "In Progress" },
  { id: "done", label: "Done" },
];

export default function TaskModal({ task, columnId, onClose }) {
  const { updateTask, deleteTask, moveTask, state } = useTaskContext();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...task, tagsInput: (task.tags || []).join(", ") });

  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleSave = () => {
    const tags = form.tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
    updateTask(task.id, {
      title: form.title,
      description: form.description,
      priority: form.priority,
      tags,
      deadline: form.deadline,
    });
    if (form.status && form.status !== columnId) {
      const targetCol = state.columns[form.status];
      moveTask(task.id, columnId, form.status, targetCol.taskIds.length);
    }
    setEditing(false);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm("Delete this task permanently?")) {
      deleteTask(task.id, columnId);
      onClose();
    }
  };

  const col = state.columns[columnId];
  const createdDate = new Date(task.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <div
      className="fixed inset-0 bg-ink/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-paper border-2 border-ink rounded-xl shadow-modal w-full max-w-lg max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b-2 border-ink">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full border border-ink" style={{ background: col.color }} />
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">{col.title}</span>
          </div>
          <div className="flex gap-2">
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="text-xs px-3 py-1.5 border-2 border-ink rounded font-semibold hover:bg-sand transition-colors"
              >
                ✏️ Edit
              </button>
            )}
            <button
              onClick={handleDelete}
              className="text-xs px-3 py-1.5 border-2 border-red-400 text-red-600 rounded font-semibold hover:bg-red-50 transition-colors"
            >
              🗑️ Delete
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center border-2 border-ink rounded hover:bg-sand transition-colors font-bold"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col gap-4">
          {editing ? (
            <>
              <div>
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full border-2 border-ink rounded px-3 py-2 text-sm bg-white focus:outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={4}
                  className="w-full border-2 border-ink rounded px-3 py-2 text-sm bg-white focus:outline-none focus:border-accent resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full border-2 border-ink rounded px-2 py-2 text-sm bg-white focus:outline-none focus:border-accent"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">Status</label>
                  <select
                    value={form.status || columnId}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full border-2 border-ink rounded px-2 py-2 text-sm bg-white focus:outline-none focus:border-accent"
                  >
                    {STATUSES.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">Deadline</label>
                <input
                  type="date"
                  value={form.deadline || ""}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                  className="w-full border-2 border-ink rounded px-3 py-2 text-sm bg-white focus:outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">Tags (comma separated)</label>
                <input
                  value={form.tagsInput}
                  onChange={(e) => setForm({ ...form, tagsInput: e.target.value })}
                  placeholder="design, bug, urgent"
                  className="w-full border-2 border-ink rounded px-3 py-2 text-sm bg-white focus:outline-none focus:border-accent"
                />
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-accent text-white font-bold py-2 rounded border-2 border-ink hover:bg-accentHover transition-colors"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 border-2 border-ink rounded font-semibold hover:bg-sand transition-colors"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-ink" style={{ fontFamily: "'Syne', sans-serif" }}>
                {task.title}
              </h2>
              {task.description ? (
                <p className="text-sm text-ink/70 leading-relaxed">{task.description}</p>
              ) : (
                <p className="text-sm text-muted italic">No description.</p>
              )}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white border-2 border-ink rounded-lg p-3">
                  <div className="text-xs text-muted font-semibold uppercase tracking-wider mb-1">Priority</div>
                  <div className="font-semibold capitalize">{task.priority}</div>
                </div>
                <div className="bg-white border-2 border-ink rounded-lg p-3">
                  <div className="text-xs text-muted font-semibold uppercase tracking-wider mb-1">Status</div>
                  <div className="font-semibold">{col.title}</div>
                </div>
                {task.deadline && (
                  <div className="bg-white border-2 border-ink rounded-lg p-3">
                    <div className="text-xs text-muted font-semibold uppercase tracking-wider mb-1">Deadline</div>
                    <div className="font-semibold">
                      {new Date(task.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                    </div>
                  </div>
                )}
                <div className="bg-white border-2 border-ink rounded-lg p-3">
                  <div className="text-xs text-muted font-semibold uppercase tracking-wider mb-1">Created</div>
                  <div className="font-semibold">{createdDate}</div>
                </div>
              </div>
              {task.tags?.length > 0 && (
                <div>
                  <div className="text-xs text-muted font-semibold uppercase tracking-wider mb-2">Tags</div>
                  <div className="flex flex-wrap gap-2">
                    {task.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-white border-2 border-ink rounded-full text-xs font-semibold">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}