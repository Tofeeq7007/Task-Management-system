import passport from 'passport'
import express from "express";
import { getAllUsers, googleCallbackController, logout, myProfile, signin, signup } from "../controller/user.controller";
import { userMiddleware } from "../middleware/authme";
const router = express.Router();


router.post("/signup",signup);
router.post("/signin",signin);
router.get("/getAll/:workspaceId",userMiddleware,getAllUsers)

// Signin with google
// import { logout, myProfile } from '../controller/user';
// import { isAuthenticated } from '../middleware/auth';


router.get('/googlelogin',passport.authenticate('google',{
    scope:['profile','email'],
}))
router.get('/login',passport.authenticate('google',{session:false}),googleCallbackController);

router.get('/me',userMiddleware,myProfile);

router.get('/logout',logout);





export default router;