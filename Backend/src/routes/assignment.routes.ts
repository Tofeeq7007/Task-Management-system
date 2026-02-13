import express from 'express';
import { userMiddleware } from '../middleware/authme';
import { assignTask, getMyAssignments, updateAssignmentStatus } from '../controller/assignment.controller';
const router = express.Router();

router.post("/assign",userMiddleware,assignTask);
router.get("/my",userMiddleware,getMyAssignments);
router.put("/:assignmentId/status",userMiddleware,updateAssignmentStatus);
export default router;