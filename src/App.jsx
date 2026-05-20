import React from "react";
import { TaskProvider } from "./context/TaskContext";
import Header from "./components/Header";
import Board from "./components/Board";

export default function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-paper">
        <Header />
        <Board />
      </div>
    </TaskProvider>
  );
}