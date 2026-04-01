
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
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-slate-100 rounded-xl shadow-lg p-8 w-96 max-w-full mx-4 border border-blue-300">
                <h2 className="text-2xl font-bold mb-6 text-slate-950">Edit Project</h2>

                {!showDeleteConfirm ? (
                    <>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-slate-950 mb-2">
                                Project Title
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-slate-950 mb-2">
                                Description
                            </label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={4}
                                className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-slate-950 mb-2">
                                Team Members
                            </label>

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
                                className="w-full px-3 py-2 border border-blue-300 rounded-md bg-white text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />

                            {input && (
                                <ul className="mt-2 border border-blue-200 rounded-md bg-white max-h-36 overflow-auto">
                                    {filteredOptions.map((option) => (
                                        <li
                                            key={option.id}
                                            onClick={() => {
                                                setTeamMembers([...teamMembers, option.id]);
                                                setInput("");
                                            }}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-50 text-slate-900"
                                        >
                                            {option.user_fname} {option.user_lname}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={onClose}
                                disabled={isLoading}
                                className="px-4 py-2 bg-slate-300 text-slate-950 font-bold rounded-md hover:bg-slate-400 disabled:opacity-50"
                            >
                                Quit
                            </button>
                            <button
                                onClick={() => setShowDeleteConfirm(true)}
                                disabled={isLoading}
                                className="px-4 py-2 bg-red-500 text-white font-bold rounded-md hover:bg-red-600 disabled:opacity-50"
                            >
                                Delete
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isLoading}
                                className="px-4 py-2 bg-blue-400 text-slate-950 font-bold rounded-md hover:bg-blue-500 disabled:opacity-50"
                            >
                                {isLoading ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <p className="text-slate-950 mb-6">
                            Are you sure you want to delete this project? This action cannot be undone.
                        </p>
                        {error && (
                            <p className="text-red-500 text-sm mb-4">{error}</p>
                        )}
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                disabled={isLoading}
                                className="px-4 py-2 bg-slate-300 text-slate-950 font-bold rounded-md hover:bg-slate-400 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={isLoading}
                                className="px-4 py-2 bg-red-500 text-white font-bold rounded-md hover:bg-red-600 disabled:opacity-50"
                            >
                                {isLoading ? "Deleting..." : "Confirm Delete"}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
