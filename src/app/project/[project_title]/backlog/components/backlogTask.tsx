import { useDraggable } from "@dnd-kit/core";

type BacklogTaskProps = {
  id: string,
  taskTitle: string;
  taskStatus?: string;
  taskPriority?: string;
};

export default function BacklogTask({ id, taskTitle, taskStatus, taskPriority }: BacklogTaskProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });
  console.log("Rendering Task:", { id, taskTitle, taskStatus, taskPriority });
  return (
    <div 
    ref={setNodeRef}
        style={{
            transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        }}               
        {...listeners}         
        {...attributes}
    className="w-full bg-slate-100 rounded-md shadow-sm border border-slate-200 flex flex-row items-center px-4 py-3 hover:shadow-md transition">
      <span className="text-base font-medium text-slate-700 flex-1 text-left truncate">{taskTitle}</span>
      <span className="text-xs text-slate-500 ml-4">{taskStatus}</span>
      <span className="text-xs text-slate-500 ml-4">{taskPriority}</span>
      <span className="text-xs text-slate-500 ml-4">Assignee</span>
    </div>
  );
} 
