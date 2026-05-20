import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { PriorityBadge, Tag, DeadlineBadge } from "./Badges";
import { useTaskContext } from "../context/TaskContext";

export default function TaskCard({ task, columnId, onOpenModal }) {
  const { deleteTask } = useTaskContext();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    cursor: isDragging ? "grabbing" : "grab",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        bg-white border-2 border-ink rounded-lg p-4
        shadow-card hover:shadow-cardHover
        transition-shadow duration-150
        select-none
        ${isDragging ? "rotate-2 scale-105 z-50" : ""}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3
          className="font-semibold text-ink text-sm leading-snug flex-1"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {task.title}
        </h3>
        <div
          className="flex gap-1 shrink-0"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(task, columnId);
            }}
            title="Edit task"
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-sand transition-colors text-muted hover:text-ink"
          >
            ✏️
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (window.confirm("Delete this task?")) deleteTask(task.id, columnId);
            }}
            title="Delete task"
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-100 transition-colors text-muted hover:text-red-600"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-ink/60 mb-3 line-clamp-2 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex flex-wrap gap-1.5 items-center">
        <PriorityBadge priority={task.priority} />
        {task.deadline && <DeadlineBadge deadline={task.deadline} />}
        {task.tags?.slice(0, 2).map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
        {task.tags?.length > 2 && (
          <span className="text-xs text-muted">+{task.tags.length - 2}</span>
        )}
      </div>
    </div>
  );
}