import { NextFunction, Request, Response } from "express";
import ErrorHandler from "../utils/Errorhandler";
import Requirebody, { loginBody } from "../validators/user.validator";
import UserModel from "../models/user";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from "../config";
import { cookieOption } from "../config/cookieOption";
import WorkspaceModel from "../models/workspace";
export const signup = async(req:Request, res:Response,next:NextFunction) =>{
    
    const result = Requirebody.safeParse(req.body);
    const {name,email,password} = req.body;
    if(!result.success){
        const message = result.error.issues[0].message;
        return next(new ErrorHandler(message,400));
    }
    try{
        const user = await UserModel.findOne({email});
        if(user){
            return next(new ErrorHandler("User Already Exist",400));
        }
        const hashPassword = await bcrypt.hash(password,6);

        await UserModel.create({
            name,
            email,
            password:hashPassword,
            authProvider:'local',
        })
        return res.status(200).json({message:"User created successfully"});
    }
    catch(err){
        return next(new ErrorHandler('',0));
    }


}

export const signin = async(req:Request, res:Response,next:NextFunction) =>{
    
    const result = loginBody.safeParse(req.body);
    const {email,password} = req.body;
    if(!result.success){
        const message = result.error.issues[0].message;
        return next(new ErrorHandler(message,400));
    }
    try{
        const user = await UserModel.findOne({email});
        if(!user){
            return next(new ErrorHandler("User doesn't Exist",400));
        }
        const isPasswordCorrect = await bcrypt.compare(password,user.password as string)
        const token = jwt.sign({
            userId: user._id
        },JWT_SECRET);
        res.cookie("token",token,cookieOption);
        return res.status(200).json({message:"User Login successfully"});
    }
    catch(err){
        return next(new ErrorHandler('',0));
    }

}



export const googleCallbackController = (req: Request, res: Response, next: NextFunction)=>{
    try{

        // @ts-ignore
        const userId = req.user?._id;
        if(!userId){
            return res.redirect("http://localhost:5173/")
        }
        console.log("User hai hu",req.user);
        const token = jwt.sign({userId},JWT_SECRET);
        res.cookie("token",token,cookieOption);
        
        return res.redirect("http://localhost:5173/dashboard");
    }
    catch(error){
        return next(new ErrorHandler('',0));
    }
}
export const logout = (req: Request, res: Response, next: NextFunction) => {
  res.clearCookie("token", cookieOption);

  return res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};

export const myProfile = async(req: Request, res: Response, next: NextFunction) => {
    console.log("User ID:", req.userId);
    const id = req.userId
    const user = await UserModel.findById(id).select("-password");
    if(!user){
        return next(new ErrorHandler("User Not Found",404));
    }
    else res.json({
        name:user.name,
        email:user.email,
        avatar:user?.avatar
    })
    
};  

// export const getAllUsers = async(req: Request, res: Response, next: NextFunction) => {
//     try{
//         const {workspaceId} = req.body;
//         const users = await UserModel.find({
//             _id:{$ne:req.userId}
//         }).select("_id name email avatar");
//         const workspace = await WorkspaceModel.findById(workspaceId);

        
//         res.status(200).json({
//             success:true,
//             count:users.length,
//             users
//         })
//     }
//     catch(err){
//         console.log("Error", err);
//         return next(new ErrorHandler('',0));
//     }
// }
export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { workspaceId } = req.params;
    console.log("Workspace ID:", workspaceId);

    if (!workspaceId) {
      return next(new ErrorHandler("Workspace ID is required", 400));
    }

    // 1️⃣ Get workspace
    const workspace = await WorkspaceModel.findById(workspaceId);

    if (!workspace) {
      return next(new ErrorHandler("Workspace not found", 404));
    }

    // 2️⃣ Collect excluded user IDs (admin + members + current user)
    const excludedUserIds = [
      workspace.admin,
      ...workspace.members,
      req.userId, // optional: also exclude yourself
    ];

    // 3️⃣ Fetch users NOT in workspace
    const users = await UserModel.find({
      _id: { $nin: excludedUserIds },
    }).select("_id name email avatar");

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (err) {
    console.error("Error:", err);
    return next(new ErrorHandler("Failed to fetch users", 500));
  }
};
