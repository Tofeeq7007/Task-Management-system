import { ChevronFirst, ChevronLast, EllipsisVertical } from "lucide-react"
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "../features/sidebarslice";
import { useRef, useState } from "react";
import { useEffect } from "react";
import { logout, profile } from "../api/taskApi";
import { UserProfilePortal } from "./profile";
import { useNavigate, useRouteContext, useRouter } from "@tanstack/react-router";
import { toast } from "react-toastify";
export const Sidebar = ({children}: {children: React.ReactNode}) => {
    const expanded = useSelector((state: any)=>state.sidebar.expanded);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useRouteContext({ from: "__root__" });
    const router = useRouter();
    function handleToogle(){
        dispatch(toggleSidebar());
    }
    console.log("USER :", user);
/////////////////////////////
    const [open,setOpen] = useState(false);
    const handleOpen = ()=>{
        setOpen(!open);
    }
    const handleClose = ()=>{
        setOpen(false);
    }
    const handleLogout = async()=>{
        try{

            console.log("logout  1")
            console.log("logout  2")
            const res = await logout();
            toast.success("Logout successfully");
            router.invalidate();
            navigate({to:"/"})
            console.log(res);
        }
        catch(err){
            toast.error("Failed to logout");
        }

        
    }

    return (
        <aside className={`h-screen ${expanded ? 'w-64' : 'w-20'} transition-[width] duration-300 ease-in-out  `}>
            <nav className="h-full flex flex-col bg-black border-r border-amber-400 shadow-sm">
                <div className="p-4 pb-2 flex justify-between items-center">
                    <div className={`flex items-center gap-4 overflow-hidden transition-all ${expanded ? "w-15" : "w-0"}`}>
                        <img src="https://cdn-icons-png.flaticon.com/512/15369/15369359.png" ></img>
                        <p className="text-white font-bold text-xl  ">Taskify</p>
                    </div>
                    <button onClick={handleToogle} className="p-1.5 rounded-lg  bg-slate-800  hover:bg-slate-700 transition-colors">

                    { expanded ? <ChevronFirst  className=" text-amber-400"></ChevronFirst> :<ChevronLast  className="text-amber-400"></ChevronLast>}
                    </button>
                </div>
                <ul className="flex-1 px-3 ">{children}</ul>
                <div onClick={handleOpen} className="border-t border-amber-600 flex p-3">
                    <img src={user.avatar}
                    alt=""
                    className="w-10 h-10 rounded-full"></img>
                    <div  className={`flex justify-between items-center overflow-hidden transition-all  ${expanded ? "w-52 ml-3" : "w-0"} `}>
                        <div className="leading-4">
                            <h4 className="font-semibold text-white">{user.name}</h4>
                            <span className="text-xs text-white">{user.email}</span>
                        </div>
                        {open && <UserProfilePortal user={user} onClose={handleClose} onLogout={handleLogout}  ></UserProfilePortal>}
                        <EllipsisVertical onClick={handleOpen} className="cursor-pointer text-white"></EllipsisVertical>
                    </div>
                </div>
            </nav>

        </aside>
    )
}

// export const Sidebar = ({ children }) => {
//   return (
//     <aside className="fixed left-0 top-0 h-screen w-64">
//       <nav className="h-full flex flex-col bg-black border-r border-amber-400 shadow-sm">

//         {/* Header */}
//         <div className="p-4 pb-2 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <img
//               src="https://cdn-icons-png.flaticon.com/512/15369/15369359.png"
//               className="w-12"
//             />
//             <p className="text-white font-bold text-xl">Taskify</p>
//           </div>
//           <button className="p-1.5 rounded-lg bg-gray-50">
//             <ChevronFirst className="bg-amber-500" />
//           </button>
//         </div>

//         {/* MENU (scrollable) */}
//         <ul className="flex-1 px-3 overflow-y-auto">
//           {children}
//         </ul>

//         {/* PROFILE (always visible) */}
//         <div className="border-t border-amber-600 flex items-center gap-3 p-3">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIFYgpCPMtvHYo7rQ8fFSEgLa1BO78b_9hHA&s"
//             className="w-10 h-10 rounded-full"
//           />
//           <div className="text-white text-sm">
//             <p className="font-semibold">User Name</p>
//             <p className="text-xs text-gray-400">user@email.com</p>
//           </div>
//         </div>

//       </nav>
//     </aside>
//   );
// };
