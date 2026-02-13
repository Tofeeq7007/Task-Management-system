import axios from "axios";
import { API_BASE } from "../config";
import type { FormData, LoginFormData, Task } from "../types";
console.log("API_BASE in taskServices:", API_BASE);
axios.defaults.withCredentials = true;


// export const getAllTasks = async (): Promise<Task[]> => {
//   const res = await axios.get(API_BASE);
//   return res.data;
// };

// export const getSortedTasks = async (): Promise<Task[]> => {
//   const res = await axios.get(`${API_BASE}/sorted/highest`);
//   return res.data;
// };

// export const createTask = async (task: CreateTaskInput): Promise<Task> => {
//   const res = await axios.post(API_BASE, task);
//   return res.data.task;
// };

// export const getTaskById = async (id: string): Promise<Task> => {
//   const res = await axios.get(`${API_BASE}/${id}`);
//   return res.data;
// };


export const login_manually = async (data: LoginFormData)=> {
  console.log(data)
  const res = await axios.post(`${API_BASE}/api/v1/signin`,
    data
  );
  return res.data;
};
export const signup_manually = async (data:FormData)=> {
  console.log(data)
  const res = await axios.post(`${API_BASE}/api/v1/signin`,
    data
  );
  return res.data;
};

export const getWorkspace = async()=>{
  console.log("getworkspace ke liye req ............")
  const res = await axios.get(`${API_BASE}/api/workspaces/my`);
  console.log("getworkspace ka res ...... : ",res.data)
  return res.data;
}


export const createWorkspace = async(data:string)=>{
  const res = await axios.post(`${API_BASE}/api/workspaces/create`,
    { name: data }
  );
  return res.data;
}

export const getWorkspaceById = async(id:string)=>{
  const res = await axios.get(`${API_BASE}/api/workspaces/${id}`);
  return res.data;
}

export const createTaskInWorkspace = async(data:Task,slug:string)=>{

  const res = await axios.post(`${API_BASE}/api/tasks/`, {
    ...data,
    workspaceId: slug
  });
  return res.data;
}

export const getTaskOfWorkspace = async(slug:string)=>{
  const res = await axios.get(`${API_BASE}/api/tasks/sorted?workspaceId=${slug}`);
  return res.data;
}


export const getGlobalUser = async(slug:string)=>{
  console.log("slug in getGlobalUser",slug)
  const res = await axios.get(`${API_BASE}/api/v1/getAll/${slug}`);
  return res.data;
}
export const getUserOfWorkspace = async(slug:string)=>{
  const res = await axios.get(`${API_BASE}/api/workspaces/${slug}`);
  return res.data;
}

export const addUserToWorkspace = async(slug:string,email:string)=>{
  const res = await axios.post(`${API_BASE}/api/workspaces/${slug}/add-member`,{
    email:email,
  });
  return res.data;
}

export const assignTaskToUser = async(taskId:string,userId:string)=>{
  const res = await axios.post(`${API_BASE}/api/assignments/assign`,{
    taskId:taskId,
    assignedTo:userId,
  });
  return res.data;
}

export const getAssignedTask = async()=>{
  const res = await axios.get(`${API_BASE}/api/assignments/my`);
  return res.data;
}

export const profile = async()=>{
  const res = await axios.get(`${API_BASE}/api/v1/me`);
  return res.data;
}
export const logout = async()=>{
  const res = await axios.get(`${API_BASE}/api/v1/logout`);
  return res.data;
}

export const deleteTask = async(id:string)=>{
  const res = await axios.delete(`${API_BASE}/api/tasks/${id}`);
  return res.data;
}