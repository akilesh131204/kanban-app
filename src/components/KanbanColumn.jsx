import React, { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";
import AddTaskForm from "./AddTaskForm";
import { useTaskContext } from "../context/TaskContext";

export default function KanbanColumn({ columnId, onOpenModal }) {
  const { state } = useTaskContext();
  const column = state.columns[columnId];
  const tasks = column.taskIds.map((id) => state.tasks[id]).filter(Boolean);
  const [showForm, setShowForm] = useState(false);

  const { setNodeRef, isOver } = useDroppable({ id: columnId });

  const COLUMN_STYLES = {
    todo: { header: "bg-todo" },
    inprogress: { header: "bg-progress" },
    done: { header: "bg-done" },
  };
  const style = COLUMN_STYLES[columnId] || COLUMN_STYLES.todo;

  return (
    <div className="flex flex-col w-full min-w-[280px] max-w-[340px]">
      {/* Column Header */}
      <div className={`flex items-center justify-between px-4 py-3 rounded-t-xl border-2 border-b-0 border-ink ${style.header}`}>
        <div className="flex items-center gap-2">
          <span
            className="font-bold text-white text-sm"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {column.title}
          </span>
          <span className="bg-white/30 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="w-6 h-6 bg-white/20 hover:bg-white/40 rounded text-white font-bold text-lg flex items-center justify-center transition-colors leading-none"
          title="Add task"
        >
          +
        </button>
      </div>

      {/* Column Body */}
      <div
        ref={setNodeRef}
        className={`
          flex-1 min-h-[400px] border-2 border-t-0 border-ink rounded-b-xl p-3
          flex flex-col gap-3 transition-colors duration-150
          ${isOver ? "bg-sand/60" : "bg-white/40"}
        `}
      >
        {showForm && (
          <AddTaskForm columnId={columnId} onClose={() => setShowForm(false)} />
        )}

        <SortableContext items={column.taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              columnId={columnId}
              onOpenModal={onOpenModal}
            />
          ))}
        </SortableContext>

        {tasks.length === 0 && !showForm && (
          <div className="flex-1 flex flex-col items-center justify-center text-muted/50 py-8 border-2 border-dashed border-muted/30 rounded-lg">
            <span className="text-3xl mb-2">📋</span>
            <p className="text-xs text-center">No tasks yet<br />Click + to add one</p>
          </div>
        )}

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="mt-auto text-xs text-muted/60 hover:text-ink border-2 border-dashed border-muted/30 hover:border-ink rounded-lg py-2 transition-all text-center font-medium"
          >
            + Add task
          </button>
        )}
      </div>
    </div>
  );
}