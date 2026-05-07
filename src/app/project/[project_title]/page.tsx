"use client";

import Column from "./components/column";
import EditProjectModal from "./components/editProject";
import { DndContext } from "@dnd-kit/core";
import { useParams, useRouter } from "next/navigation";
import { useDragAndDrop } from "../../../hooks/useDragAndDrop";
import { useEffect, useState } from "react";
import type { Task } from "../../../hooks/useDragAndDrop";
import type { DragEndEvent } from "@dnd-kit/core";
import { ProjectInfo } from "./types";


export default function KanbanBoard() {
    const params = useParams<{ project_title: string }>();
    const projectTitle = decodeURIComponent(params.project_title);
        const router = useRouter();
        type Column = {
            id: string;
            title: string;
            tasks: Task[];
        };
        const [columns, setColumns] = useState<Column[]>([
            { id: 'todo', title: 'To Do', tasks: [] },
            { id: 'in-progress', title: 'In Progress', tasks: [] },
            { id: 'blocked', title: 'Blocked', tasks: [] },
            { id: 'done', title: 'Done', tasks: [] },
        ]);

        useEffect(() => {
            
            async function fetchProjectTasks() {
                const sprintRes = await fetch(`/api/getLatestSprintNumber?projectTitle=${encodeURIComponent(projectTitle)}`);
                const sprintData = await sprintRes.json();
                console.log("Latest sprint number data:", sprintData);
                

                const sprintStatusRes = await fetch(`/api/getSprintStatus?project_title=${encodeURIComponent(projectTitle)}`);
                const sprintStatusData = await sprintStatusRes.json();
                const sprintStatus = sprintStatusData?.sprintInfo?.status_name ?? "No sprint";
                console.log("Sprint status data:", sprintStatusData);
                console.log(sprintStatus);

                if (sprintStatus === "Active") {
                const res = await fetch(`/api/getTasks?projectTitle=${encodeURIComponent(projectTitle)}`);
                const data = await res.json();
                let tasks: { task_id: string | number; task_title: string; task_status: number; current_sprint: string | number | null; priority?: number; }[] = data.tasks || [];

                tasks = tasks.filter((t) => t.current_sprint === sprintStatusData.sprintInfo.sprint_id);

                setColumns([
                    { id: 'todo', title: 'To Do', tasks: tasks.filter((t) => t.task_status === 1).map((t) => ({ id: String(t.task_id), title: t.task_title, status: String(t.task_status), priority: String(t.priority ?? "0") })) },
                    { id: 'in-progress', title: 'In Progress', tasks: tasks.filter((t) => t.task_status === 2).map((t) => ({ id: String(t.task_id), title: t.task_title, status: String(t.task_status), priority: String(t.priority ?? "0") })) },
                    { id: 'blocked', title: 'Blocked', tasks: tasks.filter((t) => t.task_status === 3).map((t) => ({ id: String(t.task_id), title: t.task_title, status: String(t.task_status), priority: String(t.priority ?? "0") })) },
                    { id: 'done', title: 'Done', tasks: tasks.filter((t) => t.task_status === 4).map((t) => ({ id: String(t.task_id), title: t.task_title, status: String(t.task_status), priority: String(t.priority ?? "0") })) },
                ]);
            }
        }
            fetchProjectTasks();
        }, [projectTitle]);

        const { handleDragEnd: handleDragEndHook } = useDragAndDrop(columns, setColumns);
    
   
    const [mounted, setMounted] = useState(false);

    const [isOwner, setIsOwner] = useState(false);
    const [projectInfo, setProjectInfo] = useState<ProjectInfo | null>(null);
    const [showEditModal, setShowEditModal] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);


   useEffect(() => {
        async function fetchProjectInfo() {
            console.log("Fetching project info for:", projectTitle);

            try {
                const res = await fetch(`/api/getProjectInfo/${encodeURIComponent(projectTitle)}`);
                const data = await res.json();
                setProjectInfo(data);
                setIsOwner(data.isOwner);
            } catch (error) {
                console.error("Error fetching project info:", error);
            }
        }

        fetchProjectInfo();
    }, [projectTitle]);

    if (!mounted) {
        return null;
    }

    
    const handleDragEnd = async (event: DragEndEvent) => {
        const move = await handleDragEndHook(event);
        console.log("Drag and drop move details:", move);
         
        if (move) {
            console.log("Updating task status for move:", move);
            const { taskId, fromColumnId, toColumnId } = move;
            try { 
                const response = await fetch(`/api/updateTaskStatus?project_title=${encodeURIComponent(projectTitle)}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ 
                        taskId,
                        fromColumnId,
                        toColumnId,
                    }),
                });
                if (!response.ok) {
                    console.error("Failed to update task status");
                }
            } catch (error) {
                console.error("Error updating task status:", error);
            }
        }
    };

   
    



    const handleSaveProject = async (updatedProject: ProjectInfo) => {
        try {
            const response = await fetch(`/api/editProject`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    projectId: updatedProject.id,
                    title: updatedProject.title,
                    description: updatedProject.description,
                    teamMembers: updatedProject.teamMembers,
                }),
            });

            if (response.ok) {
                setProjectInfo(updatedProject);
                setShowEditModal(false);
               
                console.log("Project updated successfully");
            } else {
                console.error("Failed to update project");
            }
        } catch (error) {
            console.error("Error updating project:", error);
        }
    };

    const handleDeleteProject = async () => {
        try {
            const response = await fetch(`/api/deleteProject`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    projectId: projectInfo?.id,
                }),
            });

            if (response.ok) {
                setShowEditModal(false);
                router.push("/dashboard");
            } else {
                console.error("Failed to delete project");
            }
        } catch (error) {
            console.error("Error deleting project:", error);
        }
    };

    return (
        <DndContext onDragEnd={handleDragEnd}>
                        <div className="flex flex-row py-4 items-center gap-4">
                                <button
                                        className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md w-fit hover:bg-blue-500 transition-colors"
                                        type="button"
                                        onClick={() => router.back()}
                                >
                                        ← Back
                                </button>
                                <h1 className="text-3xl pt-1">{projectInfo?.title || "Project title"}</h1>
                <button
                    className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md ml-auto mr-4 hover:bg-blue-500"
                    onClick={() => router.push(`/project/${encodeURIComponent(projectTitle)}/backlog`)}>
                    View Backlog
                </button>
                <button
                    className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md mr-4 hover:bg-blue-500"
                    onClick={() => router.push(`/project/${encodeURIComponent(projectTitle)}/MetricsDashboard`)}>
                    View Metrics
                </button>
                {isOwner && (
                    <button
                        onClick={() => setShowEditModal(true)}
                        className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md hover:bg-blue-500">
                        Edit Project
                    </button>
                )}
            </div>
            <div className="flex flex-row gap-6 pt-4 px-4 h-full items-stretch">
                {columns.map((column) => (
                    <Column key={column.id} id={String(column.id)} title={column.title} tasks={column.tasks} />
                ))}
            </div>
            
            {showEditModal && projectInfo && (
                <EditProjectModal
                    project={projectInfo}
                    onClose={() => setShowEditModal(false)}
                    onSave={handleSaveProject}
                    onDelete={handleDeleteProject}
                />
            )}
        </DndContext>
    );
}


// okay, now I need to limit it to just sprints so I am guessing the best way of doing this would be to query the database for the latest active sprint of a project, if nothing returns there are no tasks
// if something does return, use that sprint id to query for the tasks

