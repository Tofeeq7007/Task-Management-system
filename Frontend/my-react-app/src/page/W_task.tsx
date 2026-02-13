import { useState } from "react";
import { CreateTaskModal } from "../component/tasks/CreateTaskModal";
import { TaskGrid } from "../component/tasks/TaskGrid";
import type { Task } from "../types";
import { useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { createTaskInWorkspace, getTaskOfWorkspace, getWorkspaceById } from "../api/taskApi";
import { WorkspaceHeader } from "../component/workspaces/workspaceHeader";

export const W_task = ()=>{
  const [open, setOpen] = useState(false);

  const { slug } = useParams({
    from: "/dashboard/workspace/$slug",
  });

  console.log("Workspace ID:", slug);


    // Ye fetch for workspace name
    const {data ,isLoading} = useQuery({
        queryKey: ["workspace", slug],
        queryFn: ()=>getWorkspaceById(slug)
    })

    // ye fetch for task of current workspace
    const {data: taskData, isLoading: taskLoading} = useQuery({
        queryKey: ["tasks", slug],
        queryFn: ()=>getTaskOfWorkspace(slug)
    })
    
    console.log("Workspace All data:", taskData);

  const handleCreateTask = async(task: Task) => {
    console.log("HAHAHHAHAHAHAHAHAAHHA")
    const response = await createTaskInWorkspace(task,slug);
    console.log("response ",response)
    console.log("response new" , response.task)
    taskData.push(response.task)

    setOpen(false);
  };

    return(
    <div className="min-h-screen bg-slate-950 px-8 py-6">
      <WorkspaceHeader onCreate={() => setOpen(true)} name={isLoading ? "Loading..." : data.workspace.name} />
      <TaskGrid tasks={taskData} />

      {open && (
        <CreateTaskModal
          onClose={() => setOpen(false)}
          onCreate={handleCreateTask}
        />
      )}
    </div>
    )
}
