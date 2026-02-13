import { CookieOptions } from "express";
import { NODE_ENV } from "../config";

export const cookieOption:CookieOptions= {
    httpOnly:true,
    secure:NODE_ENV=="production",
    sameSite:"lax",
    maxAge:2*24*60*60*1000 // 2 days
}