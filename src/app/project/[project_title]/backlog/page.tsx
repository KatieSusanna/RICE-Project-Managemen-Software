'use client';
import { use, useState } from "react";
import BacklogTask from "./components/backlogTask";
import CreateTaskWindow from "./components/CreateTaskWindow";
import SprintWindow from "./components/SprintWindow";
import { useParams, useRouter } from "next/navigation";
import { useDragAndDrop } from "../../../../hooks/useDragAndDrop";
import BacklogDropContainer from "./components/BacklogDropContainer";
import { DndContext } from "@dnd-kit/core";
import { useEffect } from "react";
import { getProjectTasks, getProjectInfo } from "@/app/lib/data";


export default function Backlog() {
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showSprintWindow, setShowSprintWindow] = useState(false);
  const params = useParams();
  const projectTitle = decodeURIComponent(typeof params.project_title === "string" ? params.project_title : "");
  // null = loading, [] = no tasks, [task, ...] = tasks loaded
  const [tasks, setTasks] = useState<any[] | null>(null);
  


// Get IDs of tasks in Sprint Backlog
// const sprintBacklogTaskIds = columns.find(col => col.id === "sprint-backlog")?.tasks.map(task => task.id) || [];

// // Get IDs of tasks in Product Backlog
// const productBacklogTaskIds = columns.find(col => col.id === "product-backlog")?.tasks.map(task => task.id) || [];



  
  const sprintProductColumns = [
    {
      id: 'sprint-backlog',
      title: 'Sprint Backlog',
      tasks: [
        { id: '1', title: 'Set up project structure' },
        { id: '2', title: 'Configure CI/CD pipeline' },
      ],
    },
    {
      id: 'product-backlog',
      title: 'Product Backlog',
      tasks: [
        { id: '3', title: 'Implement user authentication' },
        { id: '4', title: 'Design database schema' },
        { id: '5', title: 'Build REST API endpoints' },
      ],
    },
  ];
  const { columns, handleDragEnd } = useDragAndDrop(sprintProductColumns);

  useEffect(() => {
    const fetchProjectTasks = async () => {
      const res = await fetch(`/api/getTasks?projectTitle=${encodeURIComponent(projectTitle)}`);
      const data = await res.json();
      setTasks(data.tasks || []);
      console.log("Fetched tasks for project:", data.tasks);
    };
    fetchProjectTasks();
  }, [projectTitle]);

    

  console.log("tasks", tasks);

  if (tasks === null) {
    return <div>Loading...</div>;
  }
  if (tasks.length === 0) {
    return <div>No tasks found for this project.</div>;
  }


  return (
    <DndContext onDragEnd={handleDragEnd}>
      <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] px-0 sm:px-8 py-8">
        <div className="max-w-2xl mx-auto relative">
          <div className="flex gap-4 justify-end mb-6">
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md shadow transition focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
              onClick={() => setShowCreateTask(true)}
            >
              + New Task
            </button>
            <button
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-md shadow transition focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2"
              onClick={() => setShowSprintWindow(true)}
            >
              Configure Sprint
            </button>
          </div>
          <h1 className="text-4xl font-bold mb-8 text-center">Backlog</h1>
          <div className="flex flex-col gap-8">
            {columns.map((col) => (
              <BacklogDropContainer
                key={col.id}
                id={col.id}
                title={col.title}
                tasks={col.tasks}
              />
            ))}
          </div>
        </div>
        <CreateTaskWindow
          show={showCreateTask}
          onClose={() => setShowCreateTask(false)}
          projectTitle={projectTitle}
          onTaskCreated={(newTask) => setTasks((prev) => (prev ? [...prev, newTask] : [newTask]))}
        >
          <h3 className="text-lg font-semibold mb-4">New Task (placeholder)</h3>
        </CreateTaskWindow>
        <SprintWindow
          show={showSprintWindow}
          onClose={() => setShowSprintWindow(false)}
          projectTitle={projectTitle}
        />
      </main>
    </DndContext>
  );
}




// 1. Retrieve Tasks from the Database
// Fetch all tasks for the project (e.g., via an API call in useEffect).
// Each task should have a field indicating its current backlog (e.g., backlog: "sprint-backlog" or "product-backlog").

// 2. Organise Tasks into Columns
// After fetching, split tasks into two arrays based on their backlog field.
// Set your columns state using these arrays.
// const sprintBacklogTasks = tasks.filter(task => task.backlog === "sprint-backlog");const productBacklogTasks = tasks.filter(task => task.backlog === "product-backlog");const sprintProductColumns = [  { id: "sprint-backlog", title: "Sprint Backlog", tasks: sprintBacklogTasks },  { id: "product-backlog", title: "Product Backlog", tasks: productBacklogTasks },];

// 3. Update Tasks When Moved
// In your handleDragEnd, when a task is moved between columns, update its backlog field in the database (e.g., via an API call).
// Also update the local state so the UI reflects the change immediately.

// 4. Assign Tasks to Sprint on Sprint Creation
// When a sprint is created, update all tasks with backlog: "sprint-backlog" to assign them to the new sprint (e.g., set a sprintId field).

// 5. (Optional) Sync UI with Database
// After any update, you may want to re-fetch tasks or optimistically update the UI.