// import { useParams } from "@tanstack/react-router";
import { Plus } from "lucide-react";

export const TaskHeader = ({ onCreate,name }: { onCreate: () => void,name:string }) => {

  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-semibold text-white">{name}</h2>

      <button
        onClick={onCreate}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
      >
        <Plus size={18} />
        Create Task
      </button>
    </div>
  );
};
