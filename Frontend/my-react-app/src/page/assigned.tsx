import { useQuery } from "@tanstack/react-query";
import {  getAssignedTask } from "../api/taskApi";
import { AssignGrid } from "../component/tasks/assignGrid";

export const AssignedTaskByAdmin = ()=>{




    // ye fetch for task of current workspace
    const {data: taskData, isLoading: taskLoading} = useQuery({
        queryKey: ["assignedTask"],
        queryFn: ()=>getAssignedTask()
    })
    
    console.log("Assigned All data:", taskData.validAssignments);
    
    taskData.validAssignments = taskData.validAssignments || []

    console.log("Workspace All data:", taskData.validAssignments);
    // taskData.assignments.map((item:any)=>{
    //     console.log("task : ",item.task)
    // })
    return(
    <div className="min-h-screen bg-slate-950 px-8 py-6">
      {/* <WorkspaceHeader onCreate={() => setOpen(true)} name={"Assigned Task By Admin"} /> */}
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-semibold text-white">Assigned Task By Admin</h2>
    </div>      
      <AssignGrid taskData={taskData} />

    </div>
    )
}