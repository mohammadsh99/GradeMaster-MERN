import Student from "../models/Student.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import Exam from "../models/Exam.js";
import ExamSubmission from "../models/ExamSubmission.js";
import Assignment from "../models/Assignment.js";
import AssignmentSubmission from "../models/AssignmentSubmission.js";
import Attendance from "../models/Attendance.js";


export const addStudents = async (req, res) => {
  try {
    const { students } = req.body; // Expect an array of student objects

    if (!students || !Array.isArray(students)) {
      return res.status(400).json({
        message: "Invalid request body. Please provide an array of students.",
      });
    }

    // Loop through each student object and create a new student document
    for (const student of students) {
      const {
        firstName,
        lastName,
        dateOfBirth,
        gender,
        phoneNumber,
        address,
        email,
      } = student;
      const newStudent = new Student({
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

    return res.status(201).json({ message: "Students added successfully!" });
  } catch (error) {
    res.status(400).json(error);
  }
};

export const fetchStudents = async (req, res) => {
  try {
    
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const fetchStudentsById = async (req, res) => {
  try {
    const { students } = req.body;

    if (!Array.isArray(students) || students.length === 0) {
      return res
        .status(400)
        .json({ message: "Invalid or empty students array" });
    }

    const studentList = await Promise.all(
      students.map(async (id) => {
        const st = await Student.findById(id);
        if (!st) {
          throw new Error(`Student not found with ID: ${id}`);
        }
        return `${st.firstName} ${st.lastName}`;
      })
    );
    res.status(200).json(studentList);
  } catch (error) {
    console.error(error); // Log the error for debugging
    res.status(400).json({ message: error.message });
  }
};
export const fetchStudentsByCourseId = async (req, res) => {
  try {
    const { courseId } = req.body;
    
    const enrollment = await Enrollment.find({courseId});
    
    const studentsList = await Promise.all(
      enrollment.map( async (val) =>{
        const student =  await Student.findOne({id:val.studentId});
        const name = `${student.firstName} ${student.lastName} `
        return {
          name ,
          id :student.id,
          enrollmentDate : val.enrollmentDate
        }
      })
    )

    res.status(200).json({students:studentsList})
  } catch (error) {
    res.status(400).json(error);
  }
};


export const getStudentInfo = async (req, res) => {
  try {
    const { studentId } = req.body;
    
    // Find the student
    const student = await Student.findOne({ id: studentId });
    if (!student) return res.status(401).json({ message: 'Student not found' });
    
    // Find the enrollment
    const enrollment = await Enrollment.find({ studentId });
    if (!enrollment) return res.status(401).json({ message: 'Enrollment not found' });
    console.log(enrollment)
    // Fetch course details
    const courses = await Promise.all(
      enrollment.map(async (enroll) => {
        const course = await Course.findById(enroll.courseId);
        if (!course) return { courseName: 'Unknown', enrollmentDate: enroll.enrollmentDate, credits: 0, assignments: [], exams: [] };

        // Fetch assignments
        const assignments = await Assignment.find({ courseId: enroll.courseId });
        const assignmentsWithScores = await Promise.all(assignments.map(async (as) => {
          const assignmentSubmission = await AssignmentSubmission.findOne({ assignmentId: as._id , studentId });
          return { name: as.assignmentName, score: assignmentSubmission ? assignmentSubmission.pointsEarned : 0 , totalPoints : as.totalPoints };
        }));

        // Fetch exams
        const exams = await Exam.find({ courseId: enroll.courseId });
        const examsWithScores = await Promise.all(exams.map(async (ex) => {
          const examSubmission = await ExamSubmission.findOne({ examId: ex._id, studentId });
          return { name: ex.examName, score: examSubmission ? examSubmission.pointsEarned : 0 , totalPoints:ex.totalPoints };
        }));
        //const attendances = ((await Attendance.find({courseId:enroll.courseId , studentId})).filter((att) => att.status === true)  );
        const attendances = await Attendance.find({courseId:enroll.courseId , studentId})
        return {
          courseName: course.courseName,
          enrollmentDate: enroll.enrollmentDate,
          credits: course.credits,
          assignments: assignmentsWithScores,
          exams: examsWithScores,
          attendances
        };
      })
    );
    
    res.status(200).json(courses);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}


export const deleteStudent = async (req,res)=>{
  try {
    const {studentId} = req.body;
    console.log(studentId)
    await Student.deleteOne({id:studentId});
    await Attendance.deleteMany({studentId});
    await ExamSubmission.deleteMany({studentId});
    await AssignmentSubmission.deleteMany({studentId});
    res.status(200).json({message:'Delete Sucsses'})
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export const deleteStudentFromCourse = async (req,res) =>{
  try {
    const {studentId , courseId} = req.body;
    await Enrollment.deleteMany({studentId,courseId});
    await Attendance.deleteMany({studentId,courseId});
    await ExamSubmission.deleteMany({studentId,courseId});
    await AssignmentSubmission.deleteMany({studentId,courseId});
    res.status(200).json('student delete from course succsess')
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}