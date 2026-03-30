import React from "react";
import InputBox from "@/app/components/InputBox";

type ModalProps = {
  show: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ show, onClose, children }: ModalProps) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow-lg p-8 min-w-[320px] relative">
        <InputBox id="taskTitle" type="text" placeholder="Task Title" />
        <input id="taskDescription" placeholder="Task Description" className="w-full h-24 p-2 border rounded mt-4" />
        <button
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 absolute right-4 top-4"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
