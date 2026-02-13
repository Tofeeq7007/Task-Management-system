import { useParams } from "@tanstack/react-router"
import { addUserToWorkspace } from "../api/taskApi";
import { toast } from "react-toastify";

export const UserItem = ({handlerclose,name,email,image,id}:{handlerclose: ()=>void; name:string,email:string,image:string,id:string})=>{
  const { slug } = useParams({
    from: "/dashboard/workspace/$slug",
  });
  async function handleAddUser(){
    try{
        const res = await addUserToWorkspace(slug,email);
        console.log(res);
        handlerclose();
        toast.success("User added successfully");
        
    }catch(err){
        toast.error("User already OR server error");
        handlerclose();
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
                <button onClick={handleAddUser} className="bg-blue-500 cursor-pointer text-white px-5 py-1.5 rounded-lg">Add</button>
            </div>
        </div>
    )
}