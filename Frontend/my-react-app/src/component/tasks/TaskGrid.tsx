import { useState } from "react";
import type { Task } from "../../types";
import { AssignPortal } from "../AssignPortal";
import { TaskCard } from "./TaskCard";

export const TaskGrid = ({ tasks }: { tasks: Task[] }) => {
  const [isOpen, setIsOpen] = useState(false);
   const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const handleOpen = (task:Task) => {
    setSelectedTask(task);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setSelectedTask(null);
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {isOpen && selectedTask && <AssignPortal task={selectedTask} handlerclose={handleClose}></AssignPortal>}
      {tasks.length > 0 ? tasks.map((task) => (
        <TaskCard  key={task._id}  task={task}>
           <button onClick={()=>handleOpen(task)} className="bg-indigo-500 hover:bg-indigo-600 px-3 py-1 rounded cursor-pointer text-white">AssignTo</button>
        </TaskCard>
      )) : (
        <div className="text-slate-400  col-span-full text-center py-8">No tasks available</div>
        // <p className="text-slate-400 col-span-full text-center py-8">
        //     No workspaces found
        //   </p>
      )}
    </div>
  );
};
