import { toast } from "react-toastify";
import { deleteTask } from "../../api/taskApi";
import type { Task } from "../../types";
import { Check } from "../checkportal";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";

const getLevelColor = (value: number) => {
  if (value >= 8) return "bg-red-500/20 text-red-400";
  if (value >= 5) return "bg-yellow-500/20 text-yellow-400";
  return "bg-green-500/20 text-green-400";
};

export const TaskCard = ({ task,children }: { task: Task;children?:React.ReactNode }) => {
  const queryClient = useQueryClient();
  const [open,setOpen] = useState(false);
    const { slug } = useParams({
        from: "/dashboard/workspace/$slug",
    });
  function abcd(){
    // console.log("ABAABBA");
    setOpen(true);
  }
  const handleDelete = async()=>{
    try{
      const res = await deleteTask(task._id);
      console.log("res",res);
      queryClient.invalidateQueries({queryKey:["tasks", slug]});
      toast.success("Task Deleted Successfully");
      setOpen(false);
    }catch(err){
      toast.error("Something went wrong");
      console.log("err",err);
    }
  }
  const formatedData = new Date(task.deadline).toLocaleDateString()
  // console.log("Task ID:",task._id)
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-indigo-500 transition">
      {open && <Check handleClose={()=>setOpen(false)}  handleDelete={handleDelete}></Check>}
      <div className="flex justify-between">

      <h3 className="text-white font-semibold mb-1">{task.title}</h3>
      <button  onClick={abcd} className=" px-1 bg-red-400 rounded-lg font-bold cursor-pointer">remove</button>
      </div>

      <p className="text-slate-400 text-sm mb-3">
        {task.description}
      </p>

      <div className="flex flex-wrap gap-2 text-xs mb-3">
        <span className={`px-2 py-1 rounded ${getLevelColor(task.urgency)}`}>
          Urgency: {task.urgency}/10
        </span>

        <span className={`px-2 py-1 rounded ${getLevelColor(task.importance)}`}>
          Importance: {task.importance}/10
        </span>

        <span className={`px-2 py-1 rounded ${getLevelColor(task.effort)}`}>
          Effort: {task.effort}/10
        </span>
      </div>
      <div className="flex justify-between items-center">

        <p className="text-xs text-slate-400">
          Deadline: <span className="text-white">{formatedData}</span>
        </p>
        {children}
      </div>
    </div>
  );
};
