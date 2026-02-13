import type React from "react";
import {  useRef } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCreateWorkspace: (name: string) => void;
};

export default function Modal({ isOpen, setIsOpen, handleCreateWorkspace }: ModalProps) {
    const nameRef = useRef<HTMLInputElement>(null);
    const handleCreate = async() => {
        const name = nameRef.current?.value.trim();
        if (!name) return;
        handleCreateWorkspace(name);
    };
  const portalElement = document.getElementById("portal");
  if (!portalElement || !isOpen) return null;

return ( createPortal(
  <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={() => setIsOpen(false)} // backdrop click
    >
      {/* Modal Box */}
      <div
        onClick={(e) => e.stopPropagation()} // prevent close on modal click
        className="
          w-full max-w-lg
          rounded-2xl
          bg-slate-800 text-white
          shadow-2xl
          p-6
          flex flex-col gap-6
          animate-in fade-in zoom-in-95 duration-200
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Create Workspace</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div>
          <label className="text-sm text-slate-400">
            Workspace Name
          </label>
          <input
            ref={nameRef}
            type="text"
            placeholder="Enter workspace name"
            className="
              mt-2 w-full rounded-lg
              bg-slate-700 text-white
              border border-slate-600
              px-3 py-2
              focus:outline-none
              focus:ring-2 focus:ring-blue-500
            "
          />
        </div>

        {/* Footer */}
        <div className="flex gap-4 justify-end">
          <button
            onClick={() => setIsOpen(false)}
            className="
              px-4 py-2 rounded-lg
              bg-slate-700 hover:bg-slate-600
              transition
            "
          >
            Cancel
          </button>
          <button onClick={handleCreate}
            className="
              px-4 py-2 rounded-lg
              bg-blue-600 hover:bg-blue-700
              transition
            "
          >
            Create
          </button>
        </div>
      </div>
    </div>,
    portalElement
    )
  );
}
