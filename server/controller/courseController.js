import Course from "../models/Course.js";
import Teacher from '../models/Teacher.js';
export const addCourse = async (req, res) => {
  try {
    const { courseName, courseCode, credits, teacherId } = req.body;
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) return res.status(400).json({message:'teacher not found'});
    const newCourse = new Course({courseName, courseCode, credits, teacherId});
    await newCourse.save();
    return res.status(201).json(newCourse);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getAllCourses = async (req,res) =>{
    try {
        const {teacherId} = req.body;
        const courses = await Course.find({teacherId});
        courses ? res.status(200).json(courses) : res.status(400).json({message:'there is not courses found'});
    } catch (error) {
        res.status(400).json(error)
    }
}