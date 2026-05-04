import { useDroppable } from "@dnd-kit/core";
import BacklogTask from "./../components/backlogTask";


import type { Task } from '../../../../../hooks/useDragAndDrop';
type BacklogDropContainerProps = {
    id: string;
    title: string;
    tasks?: Task[];
}; 

export default function BacklogDropContainer({ id, title, tasks = [] }: BacklogDropContainerProps) {
    const { setNodeRef } = useDroppable({ id });

    console.log("Tasks:", tasks); 

    return (
        <div
            ref={setNodeRef}
            className="flex w-full rounded-lg h-full min-h-[400px] p-4 flex-col"
        >
            <div className="flex items-center mb-4">
                <span className="h-8 w-1 bg-fuchsia-400 rounded-full mr-3"></span>
                <h2 className="text-2xl font-semibold">{title}</h2>
            </div>
            <div className="flex flex-col gap-3">
                {tasks.map((task) => (
                    <BacklogTask key={task.id} id={task.id} taskTitle={task.title} taskStatus={task.status} taskPriority={task.priority} />
                ))}
            </div>  
        </div>
    );
}
    
    //find where tasks comes from 
    //get the status of the task and display it on the card
    //get the RICE numbers calculate priority and display it on the card