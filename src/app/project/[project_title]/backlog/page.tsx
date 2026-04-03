"use client";
import { useState } from "react";
import BacklogTask from "./components/backlogTask";
import CreateTaskWindow from "./components/CreateTaskWindow";
import SprintWindow from "./components/SprintWindow";
import { useParams, useRouter } from "next/navigation";
import { useDragAndDrop } from "../../../../hooks/useDragAndDrop";
import BacklogDropContainer from "./components/BacklogDropContainer";
import { DndContext } from "@dnd-kit/core";

export default function Backlog() {
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showSprintWindow, setShowSprintWindow] = useState(false);
  const params = useParams();
  const projectTitle = decodeURIComponent(typeof params.project_title === "string" ? params.project_title : "");

  console.log("Backlog component rendered for project:", projectTitle);

  // Define Sprint Backlog and Product Backlog columns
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
        <CreateTaskWindow show={showCreateTask} onClose={() => setShowCreateTask(false)} projectTitle={projectTitle}>
          <h3 className="text-lg font-semibold mb-4">New Task (placeholder)</h3>
        </CreateTaskWindow>
        {/* SprintWindow modal for configuring sprints */}
        <SprintWindow
          show={showSprintWindow}
          onClose={() => setShowSprintWindow(false)}
          projectTitle={projectTitle}
        />
      </main>
    </DndContext>
  );
}