import dotenv from "dotenv";
dotenv.config();
export const MONGODB_URI=process.env.MONGODB_URI as string;
export const FRONTEND_URL = process.env.FRONTEND_URL as string;
export const JWT_SECRET = process.env.JWT_SECRET as string
export const NODE_ENV = process.env.NODE_ENV as string
export const MY_Email = process.env.MY_Email as string;
export const MY_Password = process.env.MY_Password as string;