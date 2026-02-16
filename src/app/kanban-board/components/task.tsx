import { useDraggable } from "@dnd-kit/core";

type TaskProps = {
    id: string,
    title: string,
}

export default function KanbanTaskCard({id, title}: TaskProps) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({id});

    return (
        <div 
        ref={setNodeRef}
        style={{
            transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        }}               
        {...listeners}         
        {...attributes}
        className={`p-4 bg-slate-100 rounded-md text-center text-slate-500 ml-3 mt-3 mb-3 mr-3 shadow-sm`}>
            <h1 className={``}>{title}</h1>
            <h1 className={``}> Priority </h1>
            <h1 className={``}> Sprint end date </h1>
        </div>
    )
}   