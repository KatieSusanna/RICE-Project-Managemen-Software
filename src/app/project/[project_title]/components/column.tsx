import KanbanTaskCard from "./task"
import { useDroppable } from "@dnd-kit/core";


type ColumnProps = {
  id: string;
  title: string;
  tasks: { id: string; title: string }[];
};

export default function Column({ id, title, tasks }: ColumnProps) {
     const { setNodeRef } = useDroppable({id,});



    return (
        <div 
        ref= { setNodeRef } 
        className = {'flex w-[500px] bg-gray-200 rounded-lg h-full min-h-[400px]'}>
            <div className="flex flex-col w-full"> 
                 <h1 className={`text-center text-gray-600 text-lg pt-2`}>{title}</h1> 
             {tasks.map((task, idx) => (
                 <KanbanTaskCard key={task.id ?? idx} id={String(task.id)} title={task.title} />
             ))}
            </div>


        </div>
    )
}