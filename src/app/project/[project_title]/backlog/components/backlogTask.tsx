type BacklogTaskProps = {
  taskTitle: string;
};

export default function BacklogTask({ taskTitle }: BacklogTaskProps) {
  return (
    <div className="w-full bg-slate-100 rounded-md shadow-sm border border-slate-200 flex flex-row items-center px-4 py-3 hover:shadow-md transition">
      <span className="text-base font-medium text-slate-700 flex-1 text-left truncate">{taskTitle}</span>
      <span className="text-xs text-slate-500 ml-4">Status</span>
      <span className="text-xs text-slate-500 ml-4">Priority</span>
      <span className="text-xs text-slate-500 ml-4">Assignee</span>
    </div>
  );
}
