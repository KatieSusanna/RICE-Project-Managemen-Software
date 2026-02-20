import { useState } from "react";
import type { DragEndEvent } from "@dnd-kit/core";

type Task = {
  id: string;
  title: string;
};

type Column = {
  id: number;
  title: string;
  tasks: Task[];
};

export function useDragAndDrop() {
  const [columns, setColumns] = useState<Column[]>([
    { id: 1, title: "To do", tasks: [{ id: "3", title: "Create Login page" }] },
    { id: 2, title: "In Progress", tasks: [{ id: "2", title: "Login Page Design" }] },
    { id: 3, title: "Complete", tasks: [{ id: "1", title: "Set up project repo" }] },
  ]);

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
