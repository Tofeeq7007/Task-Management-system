export interface LoginFormData{
    email:string,
    password:string,
}
export interface FormData{
    name:string,
    email:string,
    password:string,
}

export type Task = {
  _id: string;
  title: string;
  description: string;
  urgency: number;     // 1–10
  importance: number;  // 1–10
  effort: number;      // 1–10
  deadline: string;
};
