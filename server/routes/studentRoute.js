import express from 'express';
import { addStudents, fetchStudents, fetchStudentsById, fetchStudentsByCourseId, getStudentInfo, deleteStudent, deleteStudentFromCourse  } from '../controller/studentController.js';



const router = express.Router();

router.post('/',addStudents);
router.get('/',fetchStudents);
router.post('/id',fetchStudentsByCourseId);
router.post('/getinfo',getStudentInfo)
router.post('/delete',deleteStudent)
router.post('/delete/course',deleteStudentFromCourse)

// router.post('/fetch',getAllCourses);

export default router; 