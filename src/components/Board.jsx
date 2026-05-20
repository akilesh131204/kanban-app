import React, { useState } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import KanbanColumn from "./KanbanColumn";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";
import { useTaskContext } from "../context/TaskContext";

export default function Board() {
  const { state, moveTask, reorderSameColumn, getColumnForTask } = useTaskContext();
  const [activeTask, setActiveTask] = useState(null);
  const [activeColumnId, setActiveColumnId] = useState(null);
  const [modalData, setModalData] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragStart = ({ active }) => {
    const colId = getColumnForTask(active.id);
    setActiveTask(state.tasks[active.id]);
    setActiveColumnId(colId);
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null);
    setActiveColumnId(null);
    if (!over) return;

    const taskId = active.id;
    const fromCol = getColumnForTask(taskId);

    let toCol = over.id;
    if (!state.columns[over.id]) {
      toCol = getColumnForTask(over.id);
    }

    if (!fromCol || !toCol) return;

    if (fromCol === toCol) {
      const ids = state.columns[fromCol].taskIds;
      const oldIndex = ids.indexOf(taskId);
      const newIndex = ids.indexOf(over.id);
      if (oldIndex !== newIndex && newIndex !== -1) {
        reorderSameColumn(fromCol, arrayMove(ids, oldIndex, newIndex));
      }
    } else {
      const toIds = state.columns[toCol].taskIds;
      const overIndex = toIds.indexOf(over.id);
      const newIndex = overIndex === -1 ? toIds.length : overIndex;
      moveTask(taskId, fromCol, toCol, newIndex);
    }
  };

  const handleDragCancel = () => {
    setActiveTask(null);
    setActiveColumnId(null);
  };

  const handleOpenModal = (task, columnId) => {
    setModalData({ task, columnId });
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="flex gap-5 p-6 overflow-x-auto pb-10 min-h-[calc(100vh-64px)]">
          {state.columnOrder.map((colId) => (
            <KanbanColumn
              key={colId}
              columnId={colId}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>

        <DragOverlay dropAnimation={{ duration: 200, easing: "ease" }}>
          {activeTask && activeColumnId ? (
            <div className="rotate-3 scale-105 opacity-90">
              <TaskCard
                task={activeTask}
                columnId={activeColumnId}
                onOpenModal={() => {}}
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {modalData && (
        <TaskModal
          task={modalData.task}
          columnId={modalData.columnId}
          onClose={() => setModalData(null)}
        />
      )}
    </>
  );
}