"use client";

import { useState } from "react";
import { ProjectInfo } from "../types";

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
    const [isLoading, setIsLoading] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSave = async () => {
        setIsLoading(true);
        try {
            const updatedProject: ProjectInfo = {
                ...project,
                title,
                description,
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
