// export const WorkspaceItem = ({name}:{name:string})=>{
//     return(
//         <div className='p-4 bg-slate-700 text-white rounded-md'>
//             <p>{`${name}`}</p>
//         </div>
//     )
// }

import { useNavigate } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export const WorkspaceItem = ({id ,name,member }: {id: string, name: string,member:number }) => {

    const navigate = useNavigate();
    function openWorkspace(){
        console.log("open workspace")
        navigate({to:`/dashboard/workspace/${id}`});
    }
  return (

    <div
        key={id}
        onClick={openWorkspace}
      className="
        group
        p-4 rounded-xl
        bg-slate-800 text-white
        border border-slate-700
        hover:border-blue-500
        hover:bg-slate-800/80
        transition
        cursor-pointer
        flex items-center justify-between
      "
    >
      <div>
        <p className="font-medium">{name}</p>
        <span className="text-sm text-slate-400">
          {member} members
        </span>
      </div>

      <ChevronRight
        size={18}
        className="text-slate-400 group-hover:text-blue-400 transition"
      />
    </div>
  );
};
