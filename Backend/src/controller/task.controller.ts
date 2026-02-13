import { NextFunction, Request,Response } from "express";

import { CreateInput } from "../types/taskType";
import { calculateScore } from "../utils/scoring";
import Task from "../models/Task";
import mongoose from "mongoose";
import WorkspaceModel from "../models/workspace";
import ErrorHandler from "../utils/Errorhandler";
// import { calculateScore } from "../scoring";

export const createTask = async (req: Request, res: Response,next:NextFunction) => {
    try {
        const body: CreateInput = req.body;

        const workspace = await WorkspaceModel.findById(body.workspaceId);

        if(!workspace){
          return next(new ErrorHandler("Workspace not found",400));
        }

        if (workspace.admin.toString() !== req.userId.toString()) {
          return next(new ErrorHandler("Only admin can create tasks",400));
        }
        const score = calculateScore(body);
        const task = await Task.create({
            ...body,
            dependencies: body.dependencies?.map(id => new mongoose.Types.ObjectId(id)) || [],
            score,
            workspace:body.workspaceId,
            createdBy:req.userId
        });
        console.log(task);
        res.status(201).json({ task });
    } catch (error) {
      return next(new ErrorHandler("Failed to create task",500));
    }
};

export const getTasksByWorkspace = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const { workspaceId,page,limit } = req.query;

    if(!workspaceId){
      return next(new ErrorHandler("Workspace ID is required",400));
    }
    const workspace = await WorkspaceModel.findById(workspaceId);

    if (!workspace) {
      return next(new ErrorHandler("Workspace not found",400))
    }

    // Members only
    const isMember = workspace.members.some(
      (id) => id.toString() === req.userId.toString()
    );

    if (!isMember) {
      return next(new ErrorHandler("Access denied",400))
    }
    const pageNumber = page ? Number(page) : null;
    const pageLimit = limit ? Number(limit) : null;

    const query = await Task.find({ workspace: workspaceId })
      .sort({ score: -1, deadline: 1 })
      .populate("dependencies");

    if(pageNumber && pageLimit){
      const skip = (pageNumber-1)*pageLimit;
      //@ts-ignore
      query.skip(skip).limit(pageLimit);
    }
    const tasks = await query;
    return res.json({
      success: true,
      count: tasks.length,
      page:pageNumber,
      limit:pageLimit,
      tasks
    });
  } catch (err) {
   return next(new ErrorHandler("Failed to fetch tasks",500))
  }
};


export const getTaskById = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("dependencies");

    if (!task) {
      return next(new ErrorHandler("Task not found",400));
    }

    const workspace = await WorkspaceModel.findById(task.workspace);
    const isMember = workspace?.members.some(
      (id) => id.toString() === req.userId.toString()
    );

    if (!isMember) {
      return next(new ErrorHandler("Access denied",400));
    }

    res.json(task);
  } catch (err) {
    return next(new ErrorHandler("Failed to fetch task",500));
  }
};



export const getSortedTasks = async (req: Request, res: Response,next:NextFunction) => {
  console.log("HQ")
  try {
    console.log("req.query",req.query);
    const { workspaceId } = req.query;
    if(!workspaceId){
      return next(new ErrorHandler("Workspace ID is required",400));
    }
    console.log("WorkspaceId",workspaceId);
    const tasks = await Task.find({ workspace: workspaceId })
      .sort({ score: -1 })
      .populate("dependencies");



    console.log("tasks",tasks);
    res.json(tasks);
  } catch (err) {
    return next(new ErrorHandler("Failed to fetch tasks",501));
  }
};


export const updateTask = async (req: Request,res: Response,next: NextFunction) => {
  try {
    const { id } = req.params;
    const body: Partial<CreateInput> = req.body;

    const task = await Task.findById(id);
    if (!task) {
      return next(new ErrorHandler("Task not found", 404));
    }

    const workspace = await WorkspaceModel.findById(task.workspace);
    if (!workspace) {
      return next(new ErrorHandler("Workspace not found", 404));
    }

    if (workspace.admin.toString() !== req.userId.toString()) {
      return next(new ErrorHandler("Only admin can update task", 403));
    }

    task.title = body.title ?? task.title;
    task.description = body.description ?? task.description;
    task.urgency = body.urgency ?? task.urgency;
    task.importance = body.importance ?? task.importance;
    task.effort = body.effort ?? task.effort;
    task.deadline = body.deadline ?? task.deadline;

    if (body.dependencies) {
      task.dependencies = body.dependencies.map(
        (id) => new mongoose.Types.ObjectId(id)
      );
    }

    task.score = calculateScore({
      urgency: task.urgency==null ? 0 : task.urgency,
      importance: task.importance==null ? 0 : task.importance,
      effort: task.effort==null? 0 : task.effort,
      title: task.title,
      workspaceId: task.workspace.toString()
    } as CreateInput);

    await task.save();

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    return next(new ErrorHandler("Failed to update task", 500));
  }
};


export const deleteTask = async (req: Request,res: Response,next: NextFunction) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);
    if (!task) {
      return next(new ErrorHandler("Task not found", 404));
    }
    console.log("task",task);

    const workspace = await WorkspaceModel.findById(task.workspace);
    if (!workspace) {
      return next(new ErrorHandler("Workspace not found", 404));
    }
    console.log("workspace",workspace);
    if (workspace.admin.toString() !== req.userId.toString()) {
      return next(new ErrorHandler("Only admin can delete task", 403));
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    return next(new ErrorHandler("Failed to delete task", 500));
  }
};
