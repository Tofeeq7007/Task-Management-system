import { ModalWrapper } from "../ui/ModalWrapper";
import type { Task } from "../../types";
import { useForm, type SubmitHandler } from "react-hook-form";
import { createTaskInWorkspace } from "../../api/taskApi";
import { useParams } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const CreateTaskModal = ({onClose,onCreate,}: {onClose: () => void;onCreate: (task: Task) => void;}) => {
    const queryClient = useQueryClient();
//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     urgency: 5,
//     importance: 5,
//     effort: 5,
//     deadline: "",
//   });


    const { slug } = useParams({
        from: "/dashboard/workspace/$slug",
    });
  const {register,handleSubmit,watch,formState:{errors,isSubmitting},setError} = useForm<Task>({defaultValues:{
    title: "",
    description: "",
    urgency: 5,
    importance: 5,
    effort: 5,
    deadline: "",
  }})

//   const onsubmit = (data) => {
//     onCreate({
//       id: crypto.randomUUID(),
//       ...form,
//     });
//   };
    const onsubmit:SubmitHandler<Task> = async(data)=>{
      try{
        const response = await createTaskInWorkspace(data,slug)
        console.log("response new ",response.task)
        queryClient.invalidateQueries({queryKey:["tasks",slug]})
        toast.success("Task created successfully")
        onClose();
      }
      catch(error){
        console.log("Error: ",error);
        toast.error("Failed to create task")
        setError("root",{message:"Login failed. Please try again."})
      }        
    }
    const today = new Date().toISOString().split("T")[0];
  const Slider = ({label}: {
    label: string;
}) =>{
    const name = label.toLowerCase() as "urgency" | "importance" | "effort";
    const value = watch(name);
     return (
    <div>
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span>{label}</span>
        <span>{value}/10</span>
      </div>
      <input
        type="range"
        min={1}
        max={10}
        {...register(label.toLowerCase() as "urgency" | "importance" | "effort",{required:`${label} is required`})}
        className="w-full accent-indigo-500"
      />
    </div>
  );
}

  return (
    <ModalWrapper onClose={onClose}>
      <h3 className="text-white text-lg font-semibold mb-4">
        Create Task
      </h3>
        <form onSubmit={handleSubmit(onsubmit)}>
            
      <div className="space-y-4">
        <input
          placeholder="Title"
          className="w-full bg-slate-800 text-white px-3 py-2 rounded"
          {...register("title",{required:"Title is required"})}
          />
          {errors.title && <p className='text-orange-500 pt-1 px-2 text-xs'>{errors.title.message}</p>}

        <textarea
          placeholder="Description"
          className="w-full bg-slate-800 text-white px-3 py-2 rounded"
          {...register("description",{required:"Description is required"})}
          />
         {errors.description && <p className='text-orange-500 pt-1 px-2 text-xs'>{errors.description.message}</p>}
        <Slider label="Urgency"/>

        <Slider label="Importance"/>

        <Slider label="Effort"/>

        {/* <input
          type="date"
          min={today}
          onKeyDown={(e)=>e.preventDefault()}
          className="w-full bg-slate-800 text-white px-3 py-2 rounded"
          {...register("deadline",{required:"Deadline is required",})}
          /> */}
            <input
            type="date"
            min={today}
            onKeyDown={(e) => e.preventDefault()}
            className="w-full bg-slate-800 text-white px-3 py-2 rounded"
            {...register("deadline", {
                required: "Deadline is required",
                validate: (value) => {
                const selected = new Date(value);
                const now = new Date();
                now.setHours(0, 0, 0, 0);

                return (
                    selected >= now || "Deadline cannot be in the past"
                );
                },
            })}
            />

          {errors.deadline && <p className='text-orange-500 pt-1 px-2 text-xs'>{errors.deadline.message}</p>}
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white"
          >
          Cancel
        </button>
        <button
            type="submit"
            disabled={isSubmitting}
          className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded text-white"
          >
          Create
        </button>
      </div>
        </form>
    </ModalWrapper>
  );
};
