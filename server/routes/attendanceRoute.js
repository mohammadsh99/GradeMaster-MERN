import express from "express";
import {
  addManyAttendances,
  addOneAttendance,
  getAllAttendancesByCourseId,
  getAllAttendancesByCourseIdAndDate,
  putAttendances,
} from "../controller/attendanceController.js";

const router = express.Router();

router.post("/", addOneAttendance);
router.post("/getAll", getAllAttendancesByCourseIdAndDate);
router.post("/addMany", addManyAttendances);
router.put('/',putAttendances)
export default router;
