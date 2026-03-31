"use client";
import { useState } from "react";
import BacklogTask from "./components/backlogTask";
import CreateTaskWindow from "./components/CreateTaskWindow";
import SprintWindow from "./components/SprintWindow";
import { useParams, useRouter } from "next/navigation";

export default function Backlog() {
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showSprintWindow, setShowSprintWindow] = useState(false);
  const params = useParams();
  const projectTitle = decodeURIComponent(typeof params.project_title === "string" ? params.project_title : "");

  console.log("Backlog component rendered for project:", projectTitle);

  const sprintTasks = [
    "Set up project structure",
    "Configure CI/CD pipeline",
    "Implement user authentication",
    "Design database schema",
    "Build REST API endpoints",
  ];
  const productTasks = [
    "Create frontend UI components",
    "Integrate API with frontend",
    "Write unit and integration tests",
    "Set up logging and monitoring",
    "Prepare deployment configuration",
  ];

 

  return (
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
            <section className="mb-10">
              <div className="flex items-center mb-4">
                <span className="h-8 w-1 bg-blue-400 rounded-full mr-3"></span>
                <h2 className="text-2xl font-semibold">Sprint Backlog</h2>
              </div>
              <div className="flex flex-col gap-3">
                {sprintTasks.map((task, index) => (
                  <BacklogTask key={index} taskTitle={task} />
                ))}
              </div>
            </section>
            <section>
              <div className="flex items-center mb-4">
                <span className="h-8 w-1 bg-fuchsia-400 rounded-full mr-3"></span>
                <h2 className="text-2xl font-semibold">Product Backlog</h2>
              </div>
              <div className="flex flex-col gap-3">
                {productTasks.map((task, index) => (
                  <BacklogTask key={index} taskTitle={task} />
                ))}
              </div>
            </section>
          </div>
          <CreateTaskWindow show={showCreateTask} onClose={() => setShowCreateTask(false)} projectTitle={projectTitle}>
            <h3 className="text-lg font-semibold mb-4">New Task (placeholder)</h3>
          </CreateTaskWindow>
          {/* SprintWindow modal for configuring sprints */}
          <SprintWindow show={showSprintWindow} onClose={() => setShowSprintWindow(false)}>
            <h3 className="text-lg font-semibold mb-4">Configure Sprint (placeholder)</h3>
          </SprintWindow>
        </main>
      );
    }