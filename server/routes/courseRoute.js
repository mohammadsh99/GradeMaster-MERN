import express from 'express';
import { addCourse, getAllCourses } from '../controller/courseController.js';

const router = express.Router();


router.post('/',addCourse);
router.post('/fetch',getAllCourses);

export default router; 