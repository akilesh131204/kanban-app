import React from "react";

const PRIORITY_CONFIG = {
  low: { label: "Low", bg: "bg-green-100", text: "text-green-700", border: "border-green-300", dot: "bg-green-500" },
  medium: { label: "Medium", bg: "bg-yellow-100", text: "text-yellow-700", border: "border-yellow-300", dot: "bg-yellow-500" },
  high: { label: "High", bg: "bg-red-100", text: "text-red-700", border: "border-red-300", dot: "bg-red-500" },
};

export function PriorityBadge({ priority }) {
  const cfg = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.medium;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

export function Tag({ label }) {
  return (
    <span className="inline-block px-2 py-0.5 bg-paper border border-ink/20 text-ink/70 text-xs rounded font-medium">
      #{label}
    </span>
  );
}

export function DeadlineBadge({ deadline }) {
  if (!deadline) return null;
  const date = new Date(deadline);
  const now = new Date();
  const isOverdue = date < now;
  const isToday = date.toDateString() === now.toDateString();
  return (
    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded border font-medium ${
      isOverdue ? "bg-red-100 text-red-700 border-red-300"
      : isToday ? "bg-orange-100 text-orange-700 border-orange-300"
      : "bg-paper text-muted border-sand"
    }`}>
      📅 {date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
    </span>
  );
}