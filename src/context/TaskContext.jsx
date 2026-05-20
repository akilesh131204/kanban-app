import React, { createContext, useContext, useReducer, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "kanflow_tasks";

const initialColumns = {
  todo: { id: "todo", title: "To Do", color: "#4f8ef7", taskIds: [] },
  inprogress: { id: "inprogress", title: "In Progress", color: "#f5a623", taskIds: [] },
  done: { id: "done", title: "Done", color: "#2ecc71", taskIds: [] },
};

const columnOrder = ["todo", "inprogress", "done"];

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return null;
}

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

const initialState = loadFromStorage() || {
  tasks: {},
  columns: initialColumns,
  columnOrder,
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TASK": {
      const { task, columnId } = action.payload;
      const newTask = {
        id: uuidv4(),
        title: task.title,
        description: task.description || "",
        priority: task.priority || "medium",
        tags: task.tags || [],
        deadline: task.deadline || "",
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        tasks: { ...state.tasks, [newTask.id]: newTask },
        columns: {
          ...state.columns,
          [columnId]: {
            ...state.columns[columnId],
            taskIds: [...state.columns[columnId].taskIds, newTask.id],
          },
        },
      };
    }
    case "UPDATE_TASK": {
      const { id, updates } = action.payload;
      return {
        ...state,
        tasks: { ...state.tasks, [id]: { ...state.tasks[id], ...updates } },
      };
    }
    case "DELETE_TASK": {
      const { id, columnId } = action.payload;
      const newTasks = { ...state.tasks };
      delete newTasks[id];
      return {
        ...state,
        tasks: newTasks,
        columns: {
          ...state.columns,
          [columnId]: {
            ...state.columns[columnId],
            taskIds: state.columns[columnId].taskIds.filter((tid) => tid !== id),
          },
        },
      };
    }
    case "MOVE_TASK": {
      const { taskId, fromColumn, toColumn, newIndex } = action.payload;
      if (fromColumn === toColumn) {
        const col = state.columns[fromColumn];
        const ids = [...col.taskIds];
        const oldIndex = ids.indexOf(taskId);
        ids.splice(oldIndex, 1);
        ids.splice(newIndex, 0, taskId);
        return {
          ...state,
          columns: { ...state.columns, [fromColumn]: { ...col, taskIds: ids } },
        };
      }
      const fromIds = state.columns[fromColumn].taskIds.filter((id) => id !== taskId);
      const toIds = [...state.columns[toColumn].taskIds];
      toIds.splice(newIndex, 0, taskId);
      return {
        ...state,
        columns: {
          ...state.columns,
          [fromColumn]: { ...state.columns[fromColumn], taskIds: fromIds },
          [toColumn]: { ...state.columns[toColumn], taskIds: toIds },
        },
      };
    }
    case "REORDER_SAME_COLUMN": {
      const { columnId, taskIds } = action.payload;
      return {
        ...state,
        columns: {
          ...state.columns,
          [columnId]: { ...state.columns[columnId], taskIds },
        },
      };
    }
    default:
      return state;
  }
}

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const addTask = (task, columnId) =>
    dispatch({ type: "ADD_TASK", payload: { task, columnId } });

  const updateTask = (id, updates) =>
    dispatch({ type: "UPDATE_TASK", payload: { id, updates } });

  const deleteTask = (id, columnId) =>
    dispatch({ type: "DELETE_TASK", payload: { id, columnId } });

  const moveTask = (taskId, fromColumn, toColumn, newIndex) =>
    dispatch({ type: "MOVE_TASK", payload: { taskId, fromColumn, toColumn, newIndex } });

  const reorderSameColumn = (columnId, taskIds) =>
    dispatch({ type: "REORDER_SAME_COLUMN", payload: { columnId, taskIds } });

  const getColumnForTask = (taskId) => {
    for (const colId of state.columnOrder) {
      if (state.columns[colId].taskIds.includes(taskId)) return colId;
    }
    return null;
  };

  return (
    <TaskContext.Provider
      value={{ state, addTask, updateTask, deleteTask, moveTask, reorderSameColumn, getColumnForTask }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTaskContext must be used inside TaskProvider");
  return ctx;
}