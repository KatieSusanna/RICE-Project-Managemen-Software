
"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { ProjectInfo } from "../types";

type UserRow = {
    id: number;
    user_fname: string;
    user_lname: string;
};

interface EditProjectModalProps {
    project: ProjectInfo;
    onClose: () => void;
    onSave: (updatedProject: ProjectInfo) => void;
    onDelete: () => void;
}

export default function EditProjectModal({
    project,
    onClose,
    onSave,
    onDelete,
}: EditProjectModalProps) {
    const [title, setTitle] = useState(project.title);
    const [description, setDescription] = useState(project.description || "");
    const [input, setInput] = useState("");
    const [teamMembers, setTeamMembers] = useState<number[]>(project.teamMembers || []);
    const [teamOptions, setTeamOptions] = useState<UserRow[]>([]);
    const [userId, setUserId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchSession() {
            try {
                const res = await fetch('/api/auth/session', { cache: 'no-store' });
                if (!res.ok) return;

                const session = await res.json();
                if (session?.user?.id) {
                    setUserId(String(session.user.id));
                }
            } catch (sessionError) {
                console.error('Error fetching session:', sessionError);
            }
        }

        async function fetchUsers() {
            try {
                const res = await fetch('/api/getUsers');
                const data: UserRow[] = await res.json();
                setTeamOptions(data);
            } catch (usersError) {
                console.error('Error fetching users:', usersError);
                setTeamOptions([]);
            }
        }

        fetchSession();
        fetchUsers();
    }, []);

    useEffect(() => {
        setTeamMembers(project.teamMembers || []);
    }, [project.teamMembers]);

    const filteredOptions = teamOptions.filter((option) => {
        const fullName = `${option.user_fname} ${option.user_lname}`.toLowerCase();
        const matchesInput = fullName.includes(input.toLowerCase());
        const notSelected = !teamMembers.includes(option.id);
        const isNotCurrentUser = option.id !== parseInt(userId || '0');

        return matchesInput && notSelected && isNotCurrentUser;
    });

    const handleSave = async () => {
        setIsLoading(true);
        try {
            const updatedProject: ProjectInfo = {
                ...project,
                title,
                description,
                teamMembers,
            };
            onSave(updatedProject);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/deleteProject', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ projectId: project.id }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || 'Failed to delete project');
                return;
            }

            onDelete();
        } catch (error) {
            setError('An unexpected error occurred');
            console.error('Error deleting project:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 dark:bg-black/80 font-sans backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 px-0 pt-0 pb-8 min-w-[340px] max-w-[98vw] w-full sm:w-[440px] relative transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500 dark:focus:ring-blue-900">
                {/* Header */}
                <div className="flex items-center justify-between px-8 pt-6 pb-3 border-b border-gray-200 dark:border-gray-700 rounded-t-3xl bg-gradient-to-r from-blue-50 to-fuchsia-50 dark:from-gray-800 dark:to-gray-900">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Edit Project</h2>
                    <button
                        className="text-gray-400 hover:text-fuchsia-500 text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:focus:ring-fuchsia-700 transition-colors"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                {/* Form */}
                {!showDeleteConfirm ? (
                    <form onSubmit={e => { e.preventDefault(); handleSave(); }} className="flex flex-col gap-5 px-8 pt-6">
                        <div>
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-gray-100">Project Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-gray-100">Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={4}
                                className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-gray-100">Team Members</label>
                            <div className="flex flex-wrap gap-2 mb-3">
                                {teamMembers.map((id) => {
                                    const user = teamOptions.find((u) => u.id === id);
                                    return (
                                        <div
                                            key={id}
                                            className="flex items-center gap-2 bg-gray-200 text-gray-800 rounded-full px-3 py-1 text-sm"
                                        >
                                            {user?.user_fname} {user?.user_lname}
                                            <button
                                                type="button"
                                                onClick={() => setTeamMembers(teamMembers.filter((m) => m !== id))}
                                                className="hover:text-red-500"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Add team members"
                                className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition focus:outline-none"
                            />
                            {input && (
                                <ul className="mt-2 border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 max-h-36 overflow-auto">
                                    {filteredOptions.map((option) => (
                                        <li
                                            key={option.id}
                                            onClick={() => {
                                                setTeamMembers([...teamMembers, option.id]);
                                                setInput("");
                                            }}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
                                        >
                                            {option.user_fname} {option.user_lname}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <div className="flex justify-center gap-3 mt-10">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isLoading}
                                className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg shadow hover:bg-gray-300 dark:hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-900 font-semibold text-base"
                            >
                                Quit
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowDeleteConfirm(true)}
                                disabled={isLoading}
                                className="px-5 py-2 bg-red-500 text-white font-semibold rounded-lg shadow hover:bg-red-600 transition focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-900 text-base"
                            >
                                Delete
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="px-5 py-2 bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-900 text-base"
                            >
                                {isLoading ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="flex flex-col gap-5 px-8 pt-6">
                        <p className="text-gray-900 dark:text-gray-100 mb-6">
                            Are you sure you want to delete this project? This action cannot be undone.
                        </p>
                        {error && (
                            <p className="text-red-500 text-sm mb-4">{error}</p>
                        )}
                        <div className="flex justify-center gap-3 mt-10">
                            <button
                                type="button"
                                onClick={() => setShowDeleteConfirm(false)}
                                disabled={isLoading}
                                className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg shadow hover:bg-gray-300 dark:hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-900 font-semibold text-base"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isLoading}
                                className="px-5 py-2 bg-red-500 text-white font-semibold rounded-lg shadow hover:bg-red-600 transition focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-900 text-base"
                            >
                                {isLoading ? "Deleting..." : "Confirm Delete"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
