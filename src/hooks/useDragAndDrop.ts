
import type { DragEndEvent } from "@dnd-kit/core";

export type Task = {
  id: string;
  title: string;
  status: string;
  priority: string;
};

export type Column = {
  id: string;
  title: string;
  tasks: Task[];
};

export function useDragAndDrop(columns: Column[], setColumns: (cols: Column[]) => void) {
  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const movedTaskId = active.id;
    const destinationColumnId = over.id;

    const allTasks = columns.flatMap((column) => column.tasks);
    const movedTask = allTasks.find((task) => task.id === movedTaskId);
    if (!movedTask) return;

    const sourceColumn = columns.find((column) =>
      column.tasks.some((task) => task.id === movedTaskId)
    );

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

     return {
      taskId: movedTaskId,
      fromColumnId: sourceColumn?.id,
      toColumnId: destinationColumnId
    };

  }

  return { handleDragEnd };
}
