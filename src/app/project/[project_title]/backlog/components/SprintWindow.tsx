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
        let sprintId: number | null = null;
        try {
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
                    sprintNumber
                })
            });
            if (!response.ok) {
                const errorData = await response.json();
                setError(errorData.error || "Failed to create sprint");
                return;
            } else {
                const data = await response.json();
                sprintId = data.sprintId;
            }
        } catch (error) {
            console.error("Error creating sprint:", error);
            setError("An unexpected error occurred");
            return;
        }

        if (sprintId) {
            try {
                await fetch(`/api/assignTasksToSprint`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        taskIds: sprintBacklogTaskIds,
                        sprintId: sprintId
                    })
                });
                onClose();
            } catch (error) {
                console.error("Error assigning tasks to sprint:", error);
                setError("An unexpected error occurred while assigning tasks to the sprint");
            }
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 font-sans backdrop-blur-sm">
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 px-0 pt-0 pb-8 min-w-[340px] max-w-[98vw] w-full sm:w-[440px] relative transition-all duration-300">
                {/* Header */}
                <div className="flex items-center justify-between px-8 pt-6 pb-3 border-b border-gray-200 rounded-t-3xl bg-gradient-to-r from-blue-50 to-fuchsia-50">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Configure Sprint</h2>
                    <button
                        className="text-gray-400 hover:text-fuchsia-500 text-2xl font-bold focus:outline-none transition-colors"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                {/* Form */}
                <form onSubmit={sprintStatus === "Active" ? handleEndSprint : handleSave} className="flex flex-col gap-5 px-8 pt-6">
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-700">Sprint Name</label>
                        <input
                            type="text"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 bg-gray-100 text-gray-900 transition cursor-not-allowed focus:outline-none"
                            value={sprintStatus === "Active" && currentSprintName ? currentSprintName : sprintName}
                            readOnly
                            tabIndex={-1}
                        />
                    </div>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <label className="block text-sm font-semibold mb-1 text-gray-700">Start Date</label>
                            <input
                                type="date"
                                className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:border-fuchsia-400 bg-gray-50 text-gray-900 transition"
                                value={startDate}
                                onChange={e => setStartDate(e.target.value)}
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-semibold mb-1 text-gray-700">End Date</label>
                            <input
                                type="date"
                                className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:border-fuchsia-400 bg-gray-50 text-gray-900 transition"
                                value={endDate}
                                onChange={e => setEndDate(e.target.value)}
                            />
                        </div>
                    </div>
                    {error && <div className="text-red-500 text-sm text-center mt-1">{error}</div>}
                    <button
                        type="submit"
                        className="mt-2 bg-gradient-to-r from-fuchsia-500 to-blue-500 hover:from-fuchsia-600 hover:to-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:ring-offset-2 text-base"
                    >
                        {sprintStatus === "Active" ? "End Sprint" : "Start Sprint"}
                    </button>
                    
                </form>
            </div>
        </div>
    );
}