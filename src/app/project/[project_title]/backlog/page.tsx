"use client";
import { useState } from "react";
import type { Task as BaseTask } from "../../../../hooks/useDragAndDrop";

type Task = BaseTask & {
  backlog: string;
};
import CreateTaskWindow from "./components/CreateTaskWindow";
import SprintWindow from "./components/SprintWindow";
import { useParams } from "next/navigation";
import { useDragAndDrop } from "../../../../hooks/useDragAndDrop";
import BacklogDropContainer from "./components/BacklogDropContainer";
import { DndContext } from "@dnd-kit/core";
import { useEffect } from "react";

 

export default function Backlog() {
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showSprintWindow, setShowSprintWindow] = useState(false);
  const params = useParams();
  const projectTitle = decodeURIComponent(typeof params.project_title === "string" ? params.project_title : "");
  const [tasks, setTasks] = useState<Task[] | null>(null);

    const getSprintBacklogTaskIds = () => {
    return columns.find(col => col.id === "sprint-backlog")?.tasks.map(task => task.id) || [];
  };

  
  type Column = {
    id: string;
    title: string;
    tasks: Task[];
  };

  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'sprint-backlog',
      title: 'Sprint Backlog',
      tasks: [],
    },
    {
      id: 'product-backlog',
      title: 'Product Backlog',
      tasks: [],
    },
  ]);

  useEffect(() => {
    setColumns([
      {
        id: 'sprint-backlog',
        title: 'Sprint Backlog',
        tasks: (tasks ?? []).filter(t => t.backlog === "sprint-backlog"),
      },
      {
        id: 'product-backlog',
        title: 'Product Backlog',
        tasks: (tasks ?? []).filter(t => t.backlog === "product-backlog"),
      },
    ]);
  }, [tasks]);

  const { handleDragEnd } = useDragAndDrop(
    columns as unknown as import("../../../../hooks/useDragAndDrop").Column[],
    setColumns as unknown as (cols: import("../../../../hooks/useDragAndDrop").Column[]) => void
  );

useEffect(() => {
  let isMounted = true;
  const fetchProjectTasks = async () => {
    const res = await fetch(`/api/getTasks?projectTitle=${encodeURIComponent(projectTitle)}`);
    const data = await res.json();
    const mappedTasks = (data.tasks || []).map((t: { task_id: string | number; task_title: string; backlog?: string; current_sprint: string | null; priority?: string; taskStatus?: string; }) => ({
      id: String(t.task_id),
      title: t.task_title,
      backlog: t.current_sprint === null 
        ? (t.backlog || "product-backlog")
        : "sprint-backlog",
      status: t.taskStatus || "todo",
      priority: t.priority ?? "low"
    }));
    if (isMounted) setTasks(mappedTasks);
  };
  fetchProjectTasks();
  const interval = setInterval(fetchProjectTasks, 5000); 
  return () => {
    isMounted = false;
    clearInterval(interval);
  };
}, [projectTitle]);

    

 

  if (tasks === null) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[var(--background)] text-[var(--foreground)]">
        <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg px-8 py-12 max-w-lg w-full text-center">
          <div className="animate-pulse text-lg font-semibold text-gray-500 dark:text-gray-400">Loading tasks...</div>
        </div>
      </main>
    );
  }




  return (
    <DndContext onDragEnd={handleDragEnd}>
      <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] px-0 sm:px-8 py-10">
        <div className="max-w-4xl mx-auto relative">
          <div className="pt-10 mb-4">
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 border-0"
              onClick={() => window.history.back()}
              aria-label="Go back"
              style={{ minWidth: 80 }}
            >
              ← Back
            </button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-1 text-center sm:text-left">Backlog</h1>
              <div className="text-lg text-gray-500 dark:text-gray-400 font-medium text-center sm:text-left">Manage your project tasks and sprints</div>
            </div>
            <div className="flex gap-3 justify-center sm:justify-end">
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
                onClick={() => setShowCreateTask(true)}
              >
                + New Task
              </button>
              <button
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-5 rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2"
                onClick={() => setShowSprintWindow(true)}
              >
                Configure Sprint
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-8 bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6">
            {tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">No tasks found</div>
                <div className="text-gray-500 dark:text-gray-400 mb-4">Start by creating a new task for this project.</div>
              </div>
            ) : (
              columns.map((col) => (
                <div key={col.id} className="flex-1">
                  <BacklogDropContainer
                    id={col.id}
                    title={col.title}
                    tasks={col.tasks}
                  />
                </div>
              ))
            )}
          </div>
        </div>
        <CreateTaskWindow
          show={showCreateTask}
          onClose={() => setShowCreateTask(false)}
          projectTitle={projectTitle}
          onTaskCreated={(newTask) =>
            setTasks((prev) => {
              const taskToAdd = {
                id: newTask.id,
                title: newTask.title,
                backlog: "product-backlog",
                status: newTask.taskStatus || "todo",
                priority: "low", 
              };
              return prev ? [...prev, taskToAdd] : [taskToAdd];
            })
          }
        >
          <h3 className="text-lg font-semibold mb-4">New Task (placeholder)</h3>
        </CreateTaskWindow>
        <SprintWindow
          show={showSprintWindow}
          onClose={() => setShowSprintWindow(false)}
          projectTitle={projectTitle}
          sprintBacklogTaskIds={getSprintBacklogTaskIds()}
        />
      </main>
    </DndContext>
  );
}


