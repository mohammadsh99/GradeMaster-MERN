import express from 'express';
import { addEnrollment, deleteEnrollment } from '../controller/enrollmentController.js';

const router = express.Router();

router.post('/',addEnrollment);
router.post('/delete',deleteEnrollment)
export default router; 