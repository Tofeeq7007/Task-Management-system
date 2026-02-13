import { Plus, Search } from "lucide-react";
import { WorkspaceItem } from "../component/workspaceItem";
import { useState, useMemo } from "react";
import Modal from "../component/Modal";
import {   useQuery, useQueryClient } from "@tanstack/react-query";
import { createWorkspace, getWorkspace } from "../api/taskApi";
import { toast } from "react-toastify";

export default function WorkspaceApp() {
  const [isModelOpen, setModeOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Workspace data
const queryClient = useQueryClient();

    const handleCreateWorkspace = async(data:string)=>{
        try{
            setModeOpen(false);
            const res = await createWorkspace(data);            
            console.log("created Workspace name :",res.workspace);
            console.log("created Workspace id :",res._id);
            queryClient.invalidateQueries({queryKey:["myWorkspaces"]});   
            toast.success("Workspace created successfully");         
        }
        catch(error){
           toast.error("Failed to create workspace");
            console.log("Error : ",error);
        }
    }
    const {data,isLoading,isError,isSuccess,error} = useQuery({
      queryKey:["myWorkspaces"],
      queryFn:()=>getWorkspace()
    })

    console.log("isLoading ",isLoading)
    console.log("isError ",isError)
    console.log("isSuccess ",isSuccess)
    console.log("error ",error)


    // console.log("data : ",data?.count);
    // console.log("data : ",data?.workspace);
    // data?.workspace?.map((item)=>{
    //     console.log("item :: ",item._id, "name ",item.name , "memeber :", item.members.le);
        
    // });

  const orderedWorkspaces = useMemo(() => {
    const q = search.toLowerCase().trim();
    const workspaces = data?.workspace ?? [];

    if (!q) return workspaces;

    return [...workspaces]
      .filter(item => item.name.toLowerCase().includes(q))
      .sort((a, b) => {
        const aStarts = a.name.toLowerCase().startsWith(q);
        const bStarts = b.name.toLowerCase().startsWith(q);

        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;
        return 0;
      });
  }, [search, data.workspace]);

    console.log("orderedWorkspaces : ",orderedWorkspaces);

  return (
    <div className="min-h-screen bg-slate-950 px-8 py-6">
      {isModelOpen && (
        <Modal isOpen={isModelOpen} setIsOpen={setModeOpen}  handleCreateWorkspace={handleCreateWorkspace}></Modal>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-semibold text-white">
          My Workspaces
        </h2>

        <button
          onClick={() => setModeOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition"
        >
          <Plus size={18} />
          Create Workspace
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-xl mb-6">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search workspace..."
          className="w-full rounded-full bg-slate-800 text-white border border-slate-700 pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Workspace List */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[520px] overflow-y-auto p-4 rounded-xl border border-slate-800 bg-slate-900/60 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent"
      >
        {orderedWorkspaces.length > 0 ? (
          orderedWorkspaces.map((item: any) => (
            <WorkspaceItem key={item._id} id={item._id} name={item.name} member={item.members.length}  />
          ))
        ) : (
          <p className="text-slate-400 col-span-full text-center py-8">
            No workspaces found
          </p>
        )}
      </div>
    </div>
  );
}
