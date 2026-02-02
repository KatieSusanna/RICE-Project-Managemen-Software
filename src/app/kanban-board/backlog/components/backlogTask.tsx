export default function BacklogTask() {
    return (
        <div className = {"grid grid-cols-5 p-4 bg-slate-500 rounded-md border-gray-300 text-center w-300 pr-4 mb-2 "}>
        <h2> Task ID </h2>
        <h2>Task name</h2>
        <h2> Task status </h2>
        <h2> Task priority </h2>
        <h2> Task assignee </h2>
        </div>
    )
}