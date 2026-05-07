import React, { useState, useEffect } from "react";
import { getLatestSprintNumber } from "@/app/lib/data";
import { set } from "zod";

type SprintWindowProps = { 
    show: boolean;
    onClose: () => void;
    projectTitle?: string;
    nextSprintNumber?: number;
    sprintBacklogTaskIds?: string[]; 
};

function getTodayISO() {
    return new Date().toISOString().split("T")[0];
}

function getFutureISO(days: number) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split("T")[0];
}



export default function SprintWindow({ show, onClose, projectTitle = "", nextSprintNumber = 0, sprintBacklogTaskIds = [], }: SprintWindowProps) {
    const [sprintNumber, setSprintNumber] = useState<number>(nextSprintNumber || 1);
    const [sprintName, setSprintName] = useState(`${projectTitle} Sprint ${nextSprintNumber}`.trim());
    const [currentSprintNumber, setCurrentSprintNumber] = useState<number | null>(null);
    const [currentSprintName, setCurrentSprintName] = useState<string>("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [error, setError] = useState("");
    const [sprintStatus , setSprintStatus] = useState("");

    console.log("SprintWindow props:", { show, projectTitle, nextSprintNumber, sprintBacklogTaskIds });

    useEffect(() => {
        if (show) {
            const today = getTodayISO();
            const twoWeeks = getFutureISO(14);
            setStartDate(today);
            setEndDate(twoWeeks);
            // Fetch the next sprint number from the backend
            async function fetchNextSprintNumber() {
                const res = await fetch(`/api/getLatestSprintNumber?projectTitle=${encodeURIComponent(projectTitle)}`);
                if (res.ok) {
                    const data = await res.json();
                    const nextNum = (data.latestSprintNumber || 0) + 1;
                    setSprintNumber(nextNum);
                    setSprintName(`${projectTitle} Sprint ${nextNum}`.trim());
                } else {
                    setSprintNumber(1);
                    setSprintName(`${projectTitle} Sprint 1`.trim());
                }
            }
            if (projectTitle) fetchNextSprintNumber();
            setCurrentSprintNumber(null);
            setCurrentSprintName("");
        }
    }, [show, projectTitle]);

    useEffect(() => {
        if (show) {
            fetch(`/api/getSprintStatus?project_title=${encodeURIComponent(projectTitle)}`)
                .then(response => response.json())
                .then(data => {
                    if (data.sprintInfo && data.sprintInfo.status_name) {
                        setSprintStatus(data.sprintInfo.status_name);
                        if (data.sprintInfo.status_name === "Active") {
                            setCurrentSprintNumber(data.sprintInfo.sprint_number);
                            setCurrentSprintName(data.sprintInfo.sprint_name);
                        } else {
                            setCurrentSprintNumber(null);
                            setCurrentSprintName("");
                        }
                    } else {
                        setSprintStatus("");
                        setCurrentSprintNumber(null);
                        setCurrentSprintName("");
                    }
                })
                .catch(error => {
                    console.error("Error fetching sprint status:", error);
                    setSprintStatus("");
                    setCurrentSprintNumber(null);
                    setCurrentSprintName("");
                });
        }
    }, [show, projectTitle]);

    

    if (!show) return null;

   async function handleSave() {
    console.log("handleSave called");

    try {
        const numericTaskIds = (sprintBacklogTaskIds || []).map(id => Number(id));

        console.log("Creating sprint + assigning tasks:", {
            projectTitle,
            sprintName: `${projectTitle} Sprint ${sprintNumber}`.trim(),
            startDate,
            endDate,
            taskIds: numericTaskIds
        });

        const response = await fetch(`/api/createSprint`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                projectTitle,
                sprintName: `${projectTitle} Sprint ${sprintNumber}`.trim(),
                startDate,
                endDate,
                taskIds: numericTaskIds
            })
        });

        console.log("createSprint response status:", response.status);

        const data = await response.json();

        if (!response.ok) {
            console.error("createSprint error:", data);
            setError(data.error || "Failed to create sprint");
            return;
        }

        console.log("Sprint created + tasks assigned:", data);


    } catch (error) {
        console.error("Error creating sprint:", error);
        setError("An unexpected error occurred");
    }
}

     async function handleEndSprint() {
            try { 
                const response = await fetch(`/api/endSprint`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        projectTitle,
                    })
                }); 
            } catch (error) {
                console.error("Error ending sprint:", error);
                setError("An unexpected error occurred while ending the sprint");
            }   
        }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/80 font-sans backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 px-0 pt-0 pb-8 min-w-[340px] max-w-[98vw] w-full sm:w-[440px] relative transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500 dark:focus:ring-blue-900">
                {/* Header */}
                <div className="flex items-center justify-between px-8 pt-6 pb-3 border-b border-gray-200 dark:border-gray-700 rounded-t-3xl bg-gradient-to-r from-blue-50 to-fuchsia-50 dark:from-gray-800 dark:to-gray-900">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Configure Sprint</h2>
                    <button
                        className="text-gray-400 hover:text-fuchsia-500 text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:focus:ring-fuchsia-700 transition-colors"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                {/* Form */}
                <form onSubmit={sprintStatus === "Active" ? handleEndSprint : handleSave} className="flex flex-col gap-5 px-8 pt-6">
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-gray-100">Sprint Name</label>
                        <input
                            type="text"
                            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition cursor-not-allowed focus:outline-none"
                            value={sprintStatus === "Active" && currentSprintName ? currentSprintName : sprintName}
                            readOnly
                            tabIndex={-1}
                        />
                    </div>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-gray-100">Start Date</label>
                            <input
                                type="date"
                                className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:focus:ring-fuchsia-700 focus:border-fuchsia-400 dark:focus:border-fuchsia-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition"
                                value={startDate}
                                onChange={e => setStartDate(e.target.value)}
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-gray-100">End Date</label>
                            <input
                                type="date"
                                className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:focus:ring-fuchsia-700 focus:border-fuchsia-400 dark:focus:border-fuchsia-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition"
                                value={endDate}
                                onChange={e => setEndDate(e.target.value)}
                            />
                        </div>
                    </div>
                    {error && <div className="text-red-500 text-sm text-center mt-1">{error}</div>}
                    <button
                        type="submit"
                        className="mt-2 bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-900 focus:ring-offset-2 text-base"
                    >
                        {sprintStatus === "Active" ? "End Sprint" : "Start Sprint"}
                    </button>
                </form>
            </div>
        </div>
    );
}