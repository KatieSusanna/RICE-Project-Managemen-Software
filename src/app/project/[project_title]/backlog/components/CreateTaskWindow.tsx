import React, { useEffect } from "react";
import InputBox from "@/app/components/InputBox";
import ScoreInput from "./ScoreInput";
import { LucideInfo } from "lucide-react";
import { useState } from "react";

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
  children: React.ReactNode;
  projectTitle: string;
  onTaskCreated?: (newTask: NewTask) => void;
};

export default function Modal({ show, onClose, children, projectTitle }: ModalProps) {
  const [openTooltip, setOpenTooltip] = useState<null | 'R' | 'I' | 'C' | 'E'>(null);
  const [scoreR, setScoreR] = useState<string | number>("");
  const [scoreI, setScoreI] = useState<string | number>("");
  const [scoreC, setScoreC] = useState<string | number>("");
  const [scoreE, setScoreE] = useState<string | number>("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskStatus, setTaskStatus] = useState("todo");
  // Metric descriptions
  const [RDescription, setRDescription] = useState("");
  const [IDescription, setIDescription] = useState("");
  const [CDescription, setCDescription] = useState("");
  const [EDescription, setEDescription] = useState("");
  


  // Fetch metric descriptions when modal is shown
  useEffect(() => {
    if (!show) return;
    async function fetchMetrics() {
      try {
        const res = await fetch(`/api/getMetricDescriptions?projectTitle=${encodeURIComponent(projectTitle)}`);
        const data = await res.json();
        if (Array.isArray(data.metrics)) {
          data.metrics.forEach((metric: { metric_id: number, metric_description: string }) => {
            switch (metric.metric_id) {
              case 1:
                setRDescription(metric.metric_description);
                break;
              case 2:
                setIDescription(metric.metric_description);
                break;
              case 3:
                setCDescription(metric.metric_description);
                break;
              case 4:
                setEDescription(metric.metric_description);
                break;
              default:
                break;
            }
          });
        }
      } catch (err) {
        console.error('Error fetching metrics:', err);
      }
    }
    fetchMetrics();
  }, [show, projectTitle]);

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 dark:bg-black/80 font-sans backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 px-0 pt-0 pb-8 min-w-[340px] max-w-[98vw] w-full sm:w-[440px] relative transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500 dark:focus:ring-blue-900">
        {/* Header */}
        <div className="flex items-center justify-between px-8 pt-6 pb-3 border-b border-gray-200 dark:border-gray-700 rounded-t-3xl bg-gradient-to-r from-blue-50 to-fuchsia-50 dark:from-gray-800 dark:to-gray-900">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Create Task</h2>
          <button
            className="text-gray-400 hover:text-fuchsia-500 text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:focus:ring-fuchsia-700 transition-colors"
            onClick={onClose}
            aria-label="Close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        {/* Form */}
        <form onSubmit={e => { e.preventDefault(); handleSave(); onClose(); }} className="flex flex-col gap-5 px-8 pt-6">
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-gray-100">Task Title</label>
            <InputBox
              id="taskTitle"
              type="text"
              placeholder="Task Title"
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition focus:outline-none"
              value={taskTitle}
              onChange={e => setTaskTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-gray-100">Task Description</label>
            <textarea
              id="taskDescription"
              placeholder="Task Description"
              rows={3}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-900 focus:border-blue-400 dark:focus:border-blue-900 resize-none transition"
              value={taskDescription}
              onChange={e => setTaskDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-6">
            {['R', 'I', 'C', 'E'].map((score, idx) => {
              let description = '';
              if (score === 'R') description = RDescription;
              if (score === 'I') description = IDescription;
              if (score === 'C') description = CDescription;
              if (score === 'E') description = EDescription;
              return (
                <div className="flex items-center gap-2" key={score}>
                  <div className="relative flex items-center">
                    <LucideInfo
                      className="size-4 text-gray-400 cursor-pointer pointer-events-auto"
                      onClick={() => setOpenTooltip(openTooltip === score ? null : score as any)}
                    />
                    {openTooltip === score && (
                      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-10 flex bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs rounded px-2 py-1 shadow-lg whitespace-nowrap min-w-[120px] justify-center items-center border border-gray-300 dark:border-gray-700"
                        style={{ minHeight: '32px', maxWidth: '220px', wordBreak: 'break-word' }}>
                        {description || `Info about ${score}`}
                      </div>
                    )}
                  </div>
                  <label htmlFor={`score-${score}`} className="text-gray-900 dark:text-gray-100 font-medium text-base">{score}</label>
                  <ScoreInput id={`score-${score}`} value={
                    score === 'R' ? scoreR : score === 'I' ? scoreI : score === 'C' ? scoreC : scoreE
                  } onChange={
                    score === 'R' ? setScoreR : score === 'I' ? setScoreI : score === 'C' ? setScoreC : setScoreE
                  } />
                </div>
              );
            })}
          </div>
          <div className="flex justify-center gap-3 mt-10">
            <button
              className="px-5 py-2 bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-900 text-base"
              type="submit"
            >
              Save
            </button>
            <button
              className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg shadow hover:bg-gray-300 dark:hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-900 font-semibold text-base"
              onClick={onClose}
              type="button"
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
