// import { useParams } from "@tanstack/react-router"
import { toast } from "react-toastify";
import {  assignTaskToUser } from "../api/taskApi";
import type { Task } from "../types";


export const AssignUserItem = ({handlerclose,task,name,email,image,id}:{ handlerclose:()=>void; task:Task; name:string,email:string,image:string,id:string})=>{
//   const { slug } = useParams({
//     from: "/dashboard/workspace/$slug",
//   });
  async function handleAddUser(){
    try{
        const res = await assignTaskToUser(task._id,id);
        console.log(res);
        toast.success("User assigned successfully");
        handlerclose();
        console.log("asmamksak")
    }catch(err){
        toast.error("User Already Assigned or You are not the owner of this task")
        console.log(err);
    }
  }

    return (
        <div key={id} className="border-2 flex rounded-lg p-2 gap-6">
            <img src={image} className="size-12 rounded-full" alt="User"></img>
            <div className="flex justify-between items-center w-full text-white">
                <div>
                    <h1>{name}</h1>
                    <h4 className="text-sm">{email}</h4>
                </div>
                <button onClick={handleAddUser} className="bg-blue-500 cursor-pointer text-white px-5 py-1.5 rounded-lg">Assign</button>
            </div>
        </div>
    )
}