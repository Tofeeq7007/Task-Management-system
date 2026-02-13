import express, { Request, Response } from "express";
import { createTask, deleteTask, getSortedTasks, getTaskById, getTasksByWorkspace, updateTask } from "../controller/task.controller";
import { get } from "mongoose";
import Task from "../models/Task";
import { userMiddleware } from "../middleware/authme";
const taskRouter = express.Router();

taskRouter.post("/",userMiddleware,createTask);
/**
 * Get Tasks By Workspace
 * Supports:
 *  - Normal fetch
 *    GET /api/tasks?workspaceId=xxx
 *
 *  - Infinite scroll
 *    GET /api/tasks?workspaceId=xxx&page=1&limit=10
 */



taskRouter.get("/",userMiddleware,getTasksByWorkspace);
/**
 * Get Single Task By ID
 * GET /api/tasks/:id
 */



taskRouter.get("/sorted",userMiddleware,getSortedTasks);


taskRouter.get("/:id",userMiddleware,getTaskById);
/**
 * Get Sorted Tasks (by score)
 * GET /api/tasks/sorted?workspaceId=xxx
 */






taskRouter.put("/:id",userMiddleware,updateTask);
taskRouter.delete("/:id",userMiddleware,deleteTask);
export default taskRouter;



