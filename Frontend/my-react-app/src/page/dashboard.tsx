import { Sidebar } from "../component/sidebar"
import { Calendar, ClipboardList, UserPlus, Users2 } from "lucide-react"
import { SidebarItem } from "../component/sidebarItem"
import { Outlet } from "@tanstack/react-router"
export const Dashboard = ()=>{
    return (
        <div className="flex h-screen">
        <Sidebar>
        <SidebarItem icon={<Calendar size={20}/>} text="calendar"  ></SidebarItem>
        <SidebarItem icon={<UserPlus size={20}/>} text="Assigned-Work"  ></SidebarItem>
        <SidebarItem icon={<Users2 size={20}/>} text="WorkSpace"  ></SidebarItem>
        <SidebarItem icon={<ClipboardList size={20}/>} text="My-Task"  ></SidebarItem>
        </Sidebar>
        <div className="flex-1 overflow-auto">
            <Outlet/>
        </div>
        </div>
    )
}