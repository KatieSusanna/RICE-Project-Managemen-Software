import React from "react";
import InputBox from "@/app/components/InputBox";
import ScoreInput from "./ScoreInput";

type ModalProps = {
  show: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ show, onClose, children }: ModalProps) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 min-w-[320px] relative transition-all duration-300">
        <InputBox id="taskTitle" type="text" placeholder="Task Title" />
        <input id="taskDescription" placeholder="Task Description" className="w-full h-24 p-2 border rounded mt-4 border text-gray-900 border border-gray-500" />
        <div className="flex justify-center mt-4">
          <div className="grid grid-cols-2 gap-8">
            <div className="flex items-center gap-2">
              <label htmlFor="score-R" className="text-gray-700 font-semibold">R</label>
              <ScoreInput id="score-R" />
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="score-I" className="text-gray-700 font-semibold">I</label>
              <ScoreInput id="score-I" />
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="score-C" className="text-gray-700 font-semibold">C</label>
              <ScoreInput id="score-C" />
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="score-E" className="text-gray-700 font-semibold">E</label>
              <ScoreInput id="score-E" />
            </div>
          </div>
        </div>

        <button
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded shadow-md hover:bg-blue-600 absolute right-4 top-4 transition-all duration-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          onClick={onClose}
        >
          Close
        </button>
        
      </div>
    </div>
  );
}
