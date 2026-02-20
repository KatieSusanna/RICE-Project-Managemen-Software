type BacklogTaskProps = {
  taskTitle: string
}

export default function BacklogTask({ taskTitle }: BacklogTaskProps) {
  return (
    <div className="grid grid-cols-[1fr_3fr_2fr_1fr_1fr] p-4 bg-slate-500 rounded-md border-gray-300 text-center w-300 pr-4 mb-2">
      <h2 className="bg-fuchsia-500 rounded-sm">Task ID</h2>
      <h2>{taskTitle}</h2>
      <h2>Task status</h2>
      <h2>Task priority</h2>
      <h2>Task assignee</h2>
    </div>
  )
}
