import cron from "node-cron";
import AssignmentModel from "../models/Assignment";
import { sendTaskAssignedEmail } from "../utils/sendEmail";

cron.schedule("0 9 * * *", async () => {
  console.log("⏰ Running daily task reminder cron");
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const tasks = await AssignmentModel.find({
        status: { $ne: "completed" }
    }).populate("task assignedTo");
    
    for (const assignment of tasks) {
        const task: any = assignment.task;
        const user: any = assignment.assignedTo;
        
        
        if (!task?.deadline || !user?.email) continue;
        
        const isTomorrow =
          new Date(task.deadline).toDateString() ===
          tomorrow.toDateString();
        
        if (isTomorrow) {
      await sendTaskAssignedEmail(
        user.email,
        task.title,
        "System Reminder"
      );
    }
  }
});
