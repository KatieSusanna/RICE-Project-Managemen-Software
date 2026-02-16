"use client";

import Column from "./components/column";
import { DndContext } from "@dnd-kit/core";

export default function Kanban() {

    const [columns, setColumns] = useState([
        { id: 1, title: "To do", tasks: [{id: "3", title: "Create Login page"}] },
        { id: 2, title: "In Progress", tasks: [{id: "2", title: "Login Page Design"}] },
        { id: 3, title: "Complete", tasks: [{id: "1", title: "Set up project repo"}] },
    ]);

export default function KanbanBoard() {
    const router = useRouter();
    const { columns, handleDragEnd } = useDragAndDrop();

    return (

        <DndContext
        onDragEnd={(event) => {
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




    }}>
        <div className="flex flex-row py-4">
        <h1 className={`text-3xl pt-1 ml-5`}>Project title</h1>
        <button
     className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md ml-auto mr-4 hover:bg-blue-500`}>
        View Backlog
     </button>
     <button
     className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md mr-4 hover:bg-blue-500`}>
        View Metrics
     </button>
     </div>
        <div className="flex flex-row gap-6 pt-4 px-4 h-full items-stretch">
            {/* interate through columns state variable to render each column */}
            {columns.map((column) => (
                <Column key={column.id}  id={String(column.id)}  title={column.title} tasks={column.tasks}/>
            ))}
        </div>
        </DndContext>
    );
}