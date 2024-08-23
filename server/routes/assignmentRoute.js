import express from "express";
import { addNewAssignment, getAllAssignmentByCourseId, addOrUpdateAssignmentSubmission, getAssignmentSubmission } from "../controller/assignmentController.js";
const router = express.Router();
router.post('/',addNewAssignment);
router.post('/get',getAllAssignmentByCourseId);
router.post('/submission/add', addOrUpdateAssignmentSubmission);
router.post('/submission/get', getAssignmentSubmission)
export default router;