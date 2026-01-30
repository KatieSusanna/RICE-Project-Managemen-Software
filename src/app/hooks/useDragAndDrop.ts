import { DragEndEvent } from "@dnd-kit/core";
import { useState } from "react";

export function useDragAndDrop() {
     const [columns, setColumns] = useState([
        { id: 1, title: "To do", tasks: [{id: 3, title: "Create Login page"}] },
        { id: 2, title: "In Progress", tasks: [{id: 2, title: "Login Page Design"}] },
        { id: 3, title: "Complete", tasks: [{id: 1, title: "Set up project repo"}] },
    ]);



    function handleDragEnd(event: DragEndEvent) {
            const {active, over} = event;
            if (!over) return;

            
            const movedTaskId = active.id;
            const destinationColumnId = over.id;

            //find which column the task is being moved from
            const allTasks = columns.flatMap(column => column.tasks);
            const movedTask = allTasks.find(task => task.id === movedTaskId);
            if (!movedTask) return;

            //remove the task from its original column
            const removeTaskFromColumns = columns.map(column => ({
                ...column,
                tasks: column.tasks.filter(task => task.id !== movedTaskId),
            }));

            //add the task to its destination column 
            const addTaskToDestination = removeTaskFromColumns.map(column => {
                if (String(column.id) === String(destinationColumnId)) {
                    return {
                        ...column,
                        tasks: [...column.tasks, movedTask],
                    };
                }
                return column;
            });


                //use the state variable to update the columns and trigger a re-render 
                setColumns(addTaskToDestination)
        }

    return { columns, handleDragEnd };
}