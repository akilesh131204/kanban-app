import React from "react";
import { useTaskContext } from "../context/TaskContext";

export default function Header() {
  const { state } = useTaskContext();
  const totalTasks = Object.keys(state.tasks).length;
  const doneTasks = state.columns["done"]?.taskIds?.length || 0;

  return (
    <header className="bg-ink text-paper px-6 py-4 flex items-center justify-between border-b-2 border-ink">
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 bg-accent rounded-lg border-2 border-paper flex items-center justify-center font-black text-white text-sm"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          K
        </div>
        <div>
          <h1
            className="font-black text-xl leading-none"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            KanFlow
          </h1>
          <p className="text-xs text-paper/50 mt-0.5">Task Management Board</p>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="text-right">
          <div
            className="font-bold text-accent text-lg"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {doneTasks}/{totalTasks}
          </div>
          <div className="text-xs text-paper/50">completed</div>
        </div>
        {totalTasks > 0 && (
          <div className="w-24 bg-paper/10 rounded-full h-2 overflow-hidden border border-paper/20">
            <div
              className="h-full bg-done rounded-full transition-all duration-500"
              style={{ width: `${(doneTasks / totalTasks) * 100}%` }}
            />
          </div>
        )}
      </div>
    </header>
  );
}