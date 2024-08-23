import express from "express";
import { addNewExam, addOrEditExamSubmission, getAllExamsByCourseId, getExamSubmissionByStudentIdAndCourseId } from "../controller/examController.js";
const router = express.Router();
router.post('/add',addNewExam);
router.post('/add/submission',addOrEditExamSubmission);
router.post('/submission/get',getExamSubmissionByStudentIdAndCourseId);
router.post('/get',getAllExamsByCourseId);
export default router; 