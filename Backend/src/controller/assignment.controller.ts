import { Request, Response, NextFunction } from "express";
import Task from "../models/Task";
import ErrorHandler from "../utils/Errorhandler";
import WorkspaceModel from "../models/workspace";
import AssignmentModel from "../models/Assignment";
import UserModel from "../models/user";
import { sendTaskAssignedEmail } from "../utils/sendEmail";


export const assignTask = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {taskId,assignedTo} = req.body;

        const task = await Task.findById(taskId)

        if(!task){
            return next(new ErrorHandler("Task not found",400));
        }

        const workspace = await WorkspaceModel.findById(task.workspace);
        
        if(!workspace){
            return next(new ErrorHandler("Workspace not found",400));
        }

        if(workspace.admin.toString() !== req.userId.toString()){
            return next(new ErrorHandler("Only admin can assign tasks",400));
        }

        const isMember = workspace.members.some(
            (id) => id.toString() === assignedTo.toString()
        )

        if(!isMember){
            return next(new ErrorHandler("User is not a member of the workspace",400));
        }

        const alreadyAssigned = await AssignmentModel.findOne({
            task:taskId,
            assignedTo:assignedTo
        })
        if(alreadyAssigned){
           return next(new ErrorHandler("Task already assigned to the user",400)); 
        }
        const assignment = await AssignmentModel.create({
            task:taskId,
            assignedTo:assignedTo,
            assignedBy:req.userId
        })
        

        // Send EMail
        const user = await UserModel.findById(assignedTo);
        if(user?.email){
            await sendTaskAssignedEmail(user.email,task.title,req.userId)

        }

        res.status(201).json({
            success:true,
            message:"Task assigned successfully",
            assignment
        })


    }
    catch(err){
        console.log("Errror->",err)
        return next(new ErrorHandler("Failed to assign task",500));
    }
}

export const getMyAssignments = async (req: Request,res: Response,next: NextFunction) => {
  try {
    const assignments = await AssignmentModel.find({
      assignedTo: req.userId
    })
      .populate("task")
      .populate("assignedBy", "name email");

    const validAssignments = assignments.filter((assignment)=> assignment.task !== null);
    res.status(200).json({
      success: true,
      count: validAssignments.length,
      validAssignments
    });
  } catch (error) {
    return next(new ErrorHandler("Failed to fetch assignments", 500));
  }
};


export const updateAssignmentStatus = async (req: Request,res: Response,next: NextFunction) => {
  try {
    const { assignmentId } = req.params;
    const { status } = req.body;

    const assignment = await AssignmentModel.findById(assignmentId);
    if (!assignment) {
      return next(new ErrorHandler("Assignment not found", 404));
    }

    if (assignment.assignedBy.toString() !== req.userId.toString()) {
      return next(new ErrorHandler("Not authorized", 403));
    }

    assignment.status = status;
    await assignment.save();

    res.status(200).json({
      success: true,
      assignment
    });
  } catch (error) {
    return next(new ErrorHandler("Failed to update status", 500));
  }
};
