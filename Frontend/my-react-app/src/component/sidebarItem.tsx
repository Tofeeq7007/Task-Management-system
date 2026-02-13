import { useNavigate, useRouterState } from "@tanstack/react-router";
import {  useSelector } from "react-redux";

export const SidebarItem = ({ icon, text }: {icon: React.ReactNode, text: string}) => {
    const expanded = useSelector((state: any) => state.sidebar.expanded);
    const navigate = useNavigate();
    const {location} = useRouterState();

    const path = `/dashboard/${text}`
    const active = location.pathname === path;
    const alert = location.pathname === path;
    function handleClick(){
        navigate({to: path})
    }
  return (
    <li onClick={handleClick}
      className={`relative flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer transition-colors text-white group
        ${
          active
            ? "bg-linear-to-tr from-indigo-200 to-indigo-100 text-indigo-800"
            : "text-gray-300 hover:bg-slate-600 hover:text-white"
        }`}
    >
      <span className={`text-lg ${active ? "text-black" : "text-gray-300"}`}>{icon}</span>

      <span className={`overflow-hidden transition-all ${active ? "text-black" : "text-gray-300"} ${expanded ? "w-52 ml-3" : "w-0"}`}>{text}</span>

      {alert && (
        <span className={`absolute right-2 w-2 h-2 rounded-full bg-indigo-400 ${expanded ? "" : "top-2"} `}/>
      )}

      {!expanded && (
        <div className={`absolute left-full rounded-md px-2 py-1 ml-6 bg-indigo-100 text-indigo-800 text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0`}>
          {text}
        </div>
      )}
    </li>
  );
};
