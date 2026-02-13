import type { Task } from "../../types";
import { AssignTaskCard } from "../AssignTask/AssigntaskCard";

interface AssignGridProps {
  taskData: {
    validAssignments: Array<{
      task: Task;
    }>;
  };
}

export const AssignGrid = ({ taskData }: AssignGridProps) => {
//   console.log("task :", taskData);
//   taskData.assignments.map((item: any) => {
//     console.log("taks =>", item.task);
//   });
    console.log("taskData.validAssignments",taskData.validAssignments)

  return (
    <div className="relative w-full">
      {taskData.validAssignments.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {taskData.validAssignments.map((item: any) => (
            <div
              key={item.task._id}
              className="transition-transform duration-200 hover:-translate-y-1"
            >
              <AssignTaskCard key={item.task._id} task={item.task} Admin={item.assignedBy.name}/>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[60vh] w-full text-center">
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-8 shadow-lg">
            <h2 className="text-lg font-semibold text-white mb-2">
              No Tasks Assigned
            </h2>
            <p className="text-sm text-slate-400 max-w-xs">
              You don’t have any assigned tasks yet. Once tasks are assigned,
              they’ll appear here.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
