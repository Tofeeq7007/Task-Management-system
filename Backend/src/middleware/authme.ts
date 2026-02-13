import { NextFunction, Request, Response } from "express";
import ErrorHandler from "../utils/Errorhandler";
import jwt, { JwtPayload } from 'jsonwebtoken'
import { JWT_SECRET } from "../config";
import UserModel from "../models/user";

export const userMiddleware = async(req:Request,res:Response,next:NextFunction)=>{
    console.log("UM 1")
    try{
        const token = req.cookies["token"];
        console.log("token : ->" , token)
        console.log("UM 2")
        
        if(!token){
            return next(new ErrorHandler("Authentication Required",401))
        }
        console.log("UM 3")
        try{
            console.log("UM 3")
            const decoded = jwt.verify(token,JWT_SECRET) as JwtPayload;
            console.log("UM 4")
            const check = await UserModel.findById(decoded.userId).select("-password");
            console.log("UM 5")
            req.userId = decoded.userId;
            console.log("UM 6")
            console.log("Login User ye hai  ->", req.userId)
            next();
        }
        catch(err){
            console.log("UM 7")
            return next (new ErrorHandler("Invalid or expired token",401));
        }
    }
    catch(err){
        console.log("UM 8")
        return next(new ErrorHandler("",0))
    }
}