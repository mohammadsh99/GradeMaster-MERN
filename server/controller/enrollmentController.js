import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import Attendance from "../models/Attendance.js";
import AssignmentSubmission from "../models/AssignmentSubmission.js";
import ExamSubmission from "../models/ExamSubmission.js";
import Teacher from "../models/Teacher.js";
import Student from "../models/Student.js";
import Exam from "../models/Exam.js";


export const addEnrollment = async (req, res) => {
  try {
    const { course, students } = req.body;
    console.log(students);
    // Validate course data
    const { courseName, courseCode, credits, teacherId } = course;
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) return res.status(400).json({ message: "Teacher not found" });

    // Create and save course
    let newCourse = await Course.findOne({ courseCode });
    if (!newCourse) {
      newCourse = new Course({ courseName, courseCode, credits, teacherId });
      await newCourse.save();
    }else{
      return
    }

    // Validate students data
    if (!students || !Array.isArray(students)) {
      return res
        .status(400)
        .json({
          message: "Invalid request body. Please provide an array of students.",
        });
    }

    // Loop through each student object and create a new student document
    for (const student of students) {
      const {
        id,
        firstName,
        lastName,
        dateOfBirth,
        gender,
        phoneNumber,
        address,
        email,
      } = student;
      // Create and save enrollment
      const isExsisitEnrollment = await Enrollment.findOne({
        studentId: id,
        courseId: newCourse._id,
      });
      if (isExsisitEnrollment) return ;
      const newEnrollment = new Enrollment({studentId: id,courseId: newCourse._id,});
      await newEnrollment.save();
      // Check if the student already exists
      let newStudent = await Student.findOne({ id });
      if (!newStudent) {
        newStudent = new Student({
          id,
          firstName,
          lastName,
          dateOfBirth,
          gender,
          phoneNumber,
          address,
          email,
        });
        await newStudent.save();
      }

      // Create and save attendance
      const newAttendance = new Attendance({
        studentId: id,
        courseId: newCourse.id,
        date: newEnrollment.enrollmentDate,
      });
      await newAttendance.save();
    }

    // Send successful response
    res
      .status(201)
      .json({ message: "Students and course added successfully!", newCourse });
  } catch (error) {
    console.error("Error adding enrollment:", error);
    res
      .status(400)
      .json({ message: "Failed to add enrollment", error: error.message });
  }
};

export const deleteEnrollment = async (req, res) => {
  try {
    const { courseId } = req.body;
    console.log(courseId);
    // Validate if the course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Find all enrollments related to the course to extract student IDs
    const enrollments = await Enrollment.find({ courseId });
    const studentIds = enrollments.map((enrollment) => enrollment.studentId);

    // Delete associated enrollments
    await Enrollment.deleteMany({ courseId });

    // Delete associated attendance records
    await Attendance.deleteMany({ courseId });

    // Delete associated assignment submissions
    await AssignmentSubmission.deleteMany({ studentId: { $in: studentIds } });

    // Delete associated exam submissions
    await ExamSubmission.deleteMany({ studentId: { $in: studentIds } });

    // Delete associated exams
    await Exam.deleteMany({ courseId });

    // Delete the course
    await Course.findByIdAndDelete(courseId);

    // Send successful response
    res
      .status(200)
      .json({
        message:
          "Course, enrollments, attendance records, and submissions deleted successfully",
      });
  } catch (error) {
    console.error("Error deleting enrollment:", error);
    res
      .status(400)
      .json({ message: "Failed to delete enrollment", error: error.message });
  }
};
