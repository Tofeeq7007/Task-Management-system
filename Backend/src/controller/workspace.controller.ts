import { Request, Response, NextFunction } from "express";
import WorkspaceModel from "../models/workspace";
import ErrorHandler from "../utils/Errorhandler";
import mongoose from "mongoose";
import UserModel from "../models/user";

export const createWorkspace = async (req: Request,res: Response,next: NextFunction) => {
  try {
    const { name } = req.body;

    if (!name) {
        return next(new ErrorHandler("Workspace name is required",400));
    }
    const userId = new mongoose.Types.ObjectId(req.userId);

    const workspace = await WorkspaceModel.create({
      name: name,
      admin: userId,
      members: [userId]
    });

    res.status(201).json({
      success: true,
      workspace
    });
  } catch (error) {
    return next(new ErrorHandler('',0));
  }
};

export const addMemberToWorkspace = async(req: Request,res: Response,next: NextFunction )=>{
  try{

    const {workspaceId} = req.params;
    const {email} = req.body;
    
    const workspace = await WorkspaceModel.findById(workspaceId);
    if(!workspace){
      return next(new ErrorHandler("Workspace not found",404));
    }
    if(workspace.admin.toString() !== req.userId){
      return next(new ErrorHandler("Only admin can add members",403));
    }
    const user = await UserModel.findOne({email});
    if(!user){
      return next(new ErrorHandler("User not found",404));
    }
    if(workspace.members.includes(user._id)){
      return next(new ErrorHandler("User already a member",400));
    }
    workspace.members.push(user._id);
    await workspace.save();
    res.status(200).json({
      success: true,
      workspace
    })
  }
  catch(err){
    console.log("Error",err)
    return next(new ErrorHandler('',0));
  }
}

export const removeMemberFromWorkspace = async(req: Request,res: Response,next: NextFunction )=>{
  try{
    const {workspaceId,memberId} = req.params;
    const workspace = await WorkspaceModel.findById(workspaceId);
    if(!workspace){
      return next(new ErrorHandler("Workspace not found",404));
    }
    if(workspace.admin.toString() !== req.userId){
      return next(new ErrorHandler("Only admin can remove members",403));
    }
    const isMember = workspace.members.some((member)=>{
      return member.toString() === memberId;
    })
    if(!isMember){
      return next(new ErrorHandler("User not a member",400));
    }
    workspace.members = workspace.members.filter((member)=>member.toString() !== memberId);
    await workspace.save();
    res.status(200).json({
      success: true,
      workspace
    })
  }catch(err){
    console.log("Error",err)
    return next(new ErrorHandler('',0));
  }
}

export const getWorkspaceById = async(req: Request,res: Response,next: NextFunction )=>{
  try{
    const {workspaceId} = req.params;
    
    const workspace = await WorkspaceModel.findById(workspaceId).select("name admin members").populate("admin","name email avatar").populate("members","name email avatar");
    if(!workspace){
      return next(new ErrorHandler("Workspace not found",404));
    }
    res.status(200).json({
      success: true,
      workspace
    })
  } catch(err){
    console.log("Error",err)
    return next(new ErrorHandler('',0));
  }
}
export const getMyWorkspace = async(req: Request,res: Response,next: NextFunction )=>{

  try{
    const userId = req.userId;
    console.log("userId",userId);

    const workspace = await WorkspaceModel.find({
      $or:[
        {admin:userId},
        {members:userId}
      ]
    }).select("name admin members").populate("admin","name email avatar")
    console.log("workspace",workspace);
    return res.status(200).json({
      success: true,
      count:workspace.length,
      workspace,
    })
  }
  catch(err){
    console.log("Error",err)
    return next(new ErrorHandler('',0));
  }
}



// Work On Later
// export const transferWorkspaceAdmin = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const { workspaceId } = req.params;
//     const { newAdminId } = req.body;

//     const workspace = await WorkspaceModel.findById(workspaceId);
//     if (!workspace) {
//       return res.status(404).json({ message: "Workspace not found" });
//     }

//     // Only current admin can transfer
//     if (workspace.admin.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ message: "Only admin can transfer ownership" });
//     }

//     // New admin must be a member
//     const isMember = workspace.members.some(
//       (id) => id.toString() === newAdminId
//     );
//     if (!isMember) {
//       return res.status(400).json({ message: "User is not a workspace member" });
//     }

//     // Transfer ownership
//     workspace.admin = newAdminId;

//     // Ensure old admin remains member
//     if (!workspace.members.includes(req.user._id)) {
//       workspace.members.push(req.user._id);
//     }

//     await workspace.save();

//     res.status(200).json({
//       success: true,
//       message: "Admin role transferred successfully"
//     });
//   } catch (error) {
//     next(error);
//   }
// };
