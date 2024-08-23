import express from 'express';
import { createTeacher, fetchTeacher } from '../controller/teacherController.js';
const router = express.Router();

router.post('/',createTeacher);
router.post('/login',fetchTeacher);

export default router; 