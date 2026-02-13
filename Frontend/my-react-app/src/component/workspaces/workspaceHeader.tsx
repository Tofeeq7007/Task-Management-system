import { Plus } from "lucide-react";
import { useState } from "react";
import { UsersPortal } from "../UsersPortal";

export const WorkspaceHeader = ({ onCreate,name }: { onCreate: () => void,name:string }) => {
  const [open, setOpen] = useState(false);
  const handleclose = () => {
    setOpen(false);
  }
  
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-semibold text-white">{name}</h2>
        <div className="flex gap-4">

      {open && <UsersPortal handlerclose={handleclose}></UsersPortal>}
      <button
        onClick={()=>{
          setOpen(true)
        }}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
        >
        <Plus size={18} />
        Add Users
      </button>
      <button
        onClick={onCreate}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
        >
        <Plus size={18} />
        Create Task
      </button>
          </div>
    </div>
  );
};
