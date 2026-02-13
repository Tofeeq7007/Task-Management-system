import { createPortal } from "react-dom";
import {  useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {  getUserOfWorkspace } from "../api/taskApi";
import { useParams } from "@tanstack/react-router";
import { AssignUserItem } from "./AssignUserItem";
import type { Task } from "../types";

type AssignPortalProps = {
  handlerclose: () => void;
  task: Task;
};
export const AssignPortal = ({handlerclose,task}: AssignPortalProps) => {

  const portalElement = document.getElementById("Assign-users-portal");
  if (!portalElement) return null;

  const { slug } = useParams({
    from: "/dashboard/workspace/$slug",
  });

//   const {data} = useQuery({
//     queryKey: ["users"],
//     queryFn: () => getUserOfWorkspace(slug),
//   })

//   console.log("data of users ", data.workspace.members)
    const {data} = useQuery({
        queryKey: ["users"],
        queryFn: () => getUserOfWorkspace(slug),
    })

    console.log("data of users ", data.workspace.members)


  const [search, setSearch] = useState("");

  const users = data.workspace.members || [];
  const orderedUsers = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return users;

    return [...users]
      .filter((u) => u.name.toLowerCase().includes(q))
      .sort((a, b) => {
        const aStart = a.name.toLowerCase().startsWith(q);
        const bStart = b.name.toLowerCase().startsWith(q);
        if (aStart && !bStart) return -1;
        if (bStart && !aStart) return 1;
        return 0;
      });
  }, [search, users]);

  return createPortal(
    <div onClick={handlerclose} className="fixed inset-0 bg-black/60 flex justify-center items-start pt-10 z-50">
      <div onClick={(e)=>e.stopPropagation()} className="bg-slate-900 h-[550px] rounded-xl p-6 w-full max-w-md shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-white">Add Users</h2>
          <button
            onClick={handlerclose}
            className="text-slate-300 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users..."
          className="w-full p-2 rounded-lg bg-slate-800 text-white placeholder-slate-400 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Users list */}
        <div
          className="
            max-h-96 overflow-y-auto pr-1
            scrollbar-thin
            scrollbar-thumb-slate-700
            scrollbar-track-slate-800
          "
        >
          {orderedUsers.length > 0 ? (
            <div className="flex flex-col gap-2">
              {orderedUsers.map((item:any) => (
                <AssignUserItem handlerclose={handlerclose} task={task} name={item.name} email={item.email} image={item.avatar} id={item._id} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400">
              <p className="text-lg">User not found</p>
              <p className="text-sm">Try a different name</p>
            </div>
          )}
        </div>
      </div>
    </div>,
    portalElement
  );
};
