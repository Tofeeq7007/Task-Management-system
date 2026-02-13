import express from 'express';
import { addMemberToWorkspace, createWorkspace, getMyWorkspace, getWorkspaceById, removeMemberFromWorkspace } from '../controller/workspace.controller';
import { userMiddleware } from '../middleware/authme';

const router = express.Router();

router.post("/create",userMiddleware,createWorkspace);
router.get("/my",userMiddleware,getMyWorkspace);
router.get("/:workspaceId",userMiddleware,getWorkspaceById);

router.post("/:workspaceId/add-member",userMiddleware,addMemberToWorkspace);
router.delete("/:workspaceId/remove-member/:memberId",userMiddleware,removeMemberFromWorkspace);


// router.post(
//   "/:workspaceId/transfer-admin",
//   isAuthenticated,
//   transferWorkspaceAdmin
// );
export default router;

//How frotnnedn use these routes
// Action	                      API
// Create workspace	        POST /api/workspaces/create
// Show “My Workspaces”	    GET /api/workspaces/my
// Open a workspace	        GET /api/workspaces/:workspaceId
// Add member	                POST /api/workspaces/:id/add-member
// Remove member	            DELETE /api/workspaces/:id/remove-member/:memberId