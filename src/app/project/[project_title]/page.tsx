"use client";

import Column from "./components/column";
import { DndContext } from "@dnd-kit/core";
import { useParams, useRouter } from "next/navigation";
import { useDragAndDrop } from "../../../hooks/useDragAndDrop";
import { useEffect, useState } from "react";
import { set } from "zod";

export default function KanbanBoard() {
    const router = useRouter();
    const { columns, handleDragEnd } = useDragAndDrop();
    const params = useParams<{ project_title: string }>();
    const projectTitle = decodeURIComponent(params.project_title);
    const [mounted, setMounted] = useState(false);

    const [isOwner, setIsOwner] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);


   useEffect(() => {
        async function fetchProjectInfo() {
            console.log("Fetching project info for:", projectTitle);
            try {
                const res = await fetch(`/api/getProjectInfo/${encodeURIComponent(projectTitle)}`);
                const data = await res.json();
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

    



    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div className="flex flex-row py-4">
                <h1 className="text-3xl pt-1 ml-5">Project title</h1>
                <button
                    className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md ml-auto mr-4 hover:bg-blue-500"
                    onClick={() => router.push("/kanban-board/backlog")}>
                    View Backlog
                </button>
                <button
                    className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md mr-4 hover:bg-blue-500">
                    View Metrics
                </button>
                {isOwner && (
                    <button className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md hover:bg-blue-500">
                        Edit Project
                    </button>
                )}
            </div>
            <div className="flex flex-row gap-6 pt-4 px-4 h-full items-stretch">
                {columns.map((column) => (
                    <Column key={column.id} id={String(column.id)} title={column.title} tasks={column.tasks} />
                ))}
            </div>
        </DndContext>
    );
}
