import React from "react";
import InputBox from "@/app/components/InputBox";
import ScoreInput from "./ScoreInput";
import { LucideInfo } from "lucide-react";
import { useState } from "react";

type NewTask = {
  id: string;
  title: string;
type NewTask = {
  id: string;
  title: string;
  description: string;
  projectTitle: string;
  scoreR: string | number;
  scoreI: string | number;
  scoreC: string | number;
  scoreE: string | number;
  taskStatus: string;
};

type ModalProps = {
  show: boolean;
  onClose: () => void;
  projectTitle: string;
  onTaskCreated?: (newTask: NewTask) => void;
};

export default function Modal({ show, onClose, projectTitle }: ModalProps) {
  const [scoreR, setScoreR] = useState<string | number>("");
  const [scoreI, setScoreI] = useState<string | number>("");
  const [scoreC, setScoreC] = useState<string | number>("");
  const [scoreE, setScoreE] = useState<string | number>("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskStatus, setTaskStatus] = useState("todo");

  if (!show) return null;

  async function handleSave() {
    try {
      const Response = await fetch(`/api/createTask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: taskTitle,
          description: taskDescription,
          projectTitle: projectTitle,
          scoreR: scoreR,
          scoreI: scoreI,
type ModalProps = {
  show: boolean;
  onClose: () => void;
  projectTitle: string;
  onTaskCreated?: (newTask: NewTask) => void;
};

export default function Modal({ show, onClose, projectTitle }: ModalProps) {
  const [scoreR, setScoreR] = useState<string | number>("");
  const [scoreI, setScoreI] = useState<string | number>("");
  const [scoreC, setScoreC] = useState<string | number>("");
  const [scoreE, setScoreE] = useState<string | number>("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskStatus, setTaskStatus] = useState("todo");

  if (!show) return null;

  async function handleSave() {
    try {
      await fetch(`/api/createTask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: taskTitle,
          description: taskDescription,
          projectTitle: projectTitle,
          scoreR: scoreR,
          scoreI: scoreI,
          scoreC: scoreC,
          scoreE: scoreE,
          taskStatus: taskStatus
        })
      });
    } catch (error) {
      console.error("Error creating task:", error);
    }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 font-sans">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-10 min-w-[420px] max-w-[98vw] w-full sm:w-[520px] relative transition-all duration-300">
        <div className="flex justify-end mb-2">
          <select
            defaultValue="todo"
            className="px-3 py-1 rounded font-semibold text-sm shadow border focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition outline-none"
            style={{
              backgroundColor: 'var(--status-bg, #f3f4f6)',
              color: 'var(--status-color, #374151)'
            }}
            onChange={e => {
              const colorMap = {
                todo: ['#f3f4f6', '#374151'],
                "in-progress": ['#fef9c3', '#b45309'],
                done: ['#d1fae5', '#047857'],
                blocked: ['#fee2e2', '#b91c1c']
              };
              type Status = keyof typeof colorMap;
              const status = e.target.value as Status;
              setTaskStatus(status);
              const [bg, color] = colorMap[status] || colorMap.todo;
              e.target.style.setProperty('--status-bg', bg);
              e.target.style.setProperty('--status-color', color);
            }}
          >
            <option value="todo" style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>To do</option>
            <option value="in-progress" style={{ backgroundColor: '#fef9c3', color: '#b45309' }}>In Progress</option>
            <option value="done" style={{ backgroundColor: '#d1fae5', color: '#047857' }}>Done</option>
            <option value="blocked" style={{ backgroundColor: '#fee2e2', color: '#b91c1c' }}>Blocked</option>
          </select>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center tracking-tight">Create Task</h2>
        <div className="space-y-5">
          <InputBox
            id="taskTitle"
            type="text"
            placeholder="Task Title"
            className="w-full text-base"
            value={taskTitle}
            onChange={e => setTaskTitle(e.target.value)}
          />
          <textarea
            id="taskDescription"
            placeholder="Task Description"
            rows={3}
            className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 resize-none transition"
            value={taskDescription}
            onChange={e => setTaskDescription(e.target.value)}
          />
          <div className="flex justify-center">
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-2">
                <LucideInfo className="size-4 text-gray-400" />
                <label htmlFor="score-R" className="text-gray-600 font-medium text-base">R</label>
                <ScoreInput id="score-R" value={scoreR} onChange={setScoreR} />
              </div>
              <div className="flex items-center gap-2">
                <LucideInfo className="size-4 text-gray-400" />
                <label htmlFor="score-I" className="text-gray-600 font-medium text-base">I</label>
                <ScoreInput id="score-I" value={scoreI} onChange={setScoreI} />
              </div>
              <div className="flex items-center gap-2">
                <LucideInfo className="size-4 text-gray-400" />
                <label htmlFor="score-C" className="text-gray-600 font-medium text-base">C</label>
                <ScoreInput id="score-C" value={scoreC} onChange={setScoreC} />
              </div>
              <div className="flex items-center gap-2">
                <LucideInfo className="size-4 text-gray-400" />
                <label htmlFor="score-E" className="text-gray-600 font-medium text-base">E</label>
                <ScoreInput id="score-E" value={scoreE} onChange={setScoreE} />
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-3 mt-10">
          <button
            className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-all duration-200 focus:ring-2 focus:ring-blue-300 focus:outline-none font-semibold text-base"
            onClick={() => { handleSave(); onClose(); }}
            type="button"
          >
            Save
          </button>
          <button
            className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg shadow hover:bg-gray-300 transition-all duration-200 focus:ring-2 focus:ring-gray-300 focus:outline-none font-semibold text-base"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
