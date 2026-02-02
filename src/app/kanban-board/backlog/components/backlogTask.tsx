export default function BacklogTask() {
    return (
        <div className = {`flex flex-row justify-center p-4 border-b-2 border-gray-300`}>
        <h2> Task ID </h2>
        <h2>Task name</h2>
        <h2> Task status </h2>
        <h2> Task priority </h2>
        <h2> Task assignee </h2>
        </div>
    )
}