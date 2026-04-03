import { useState } from "react";
import type { DragEndEvent } from "@dnd-kit/core";

export type Task = {
  id: string;
  title: string;
};

export type Column = {
  id: string;
  title: string;
  tasks: Task[];
};

export function useDragAndDrop(initialColumns: Column[]) {
  const [columns, setColumns] = useState<Column[]>(initialColumns);



  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const movedTaskId = active.id;
    const destinationColumnId = over.id;

    const allTasks = columns.flatMap((column) => column.tasks);
    const movedTask = allTasks.find((task) => task.id === movedTaskId);
    if (!movedTask) return;

    const removeTaskFromColumns = columns.map((column) => ({
      ...column,
      tasks: column.tasks.filter((task) => task.id !== movedTaskId),
    }));

    const addTaskToDestination = removeTaskFromColumns.map((column) => {
      if (String(column.id) === String(destinationColumnId)) {
        return {
          ...column,
          tasks: [...column.tasks, movedTask],
        };
      }
      return column;
    });

    setColumns(addTaskToDestination);
  }

  return { columns, handleDragEnd };
}
