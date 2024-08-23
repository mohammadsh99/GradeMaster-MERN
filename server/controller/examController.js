import Exam from "../models/Exam.js";
import ExamSubmission from "../models/ExamSubmission.js";

export const getAllExamsByCourseId = async (req, res) => {
  try {
    const { courseId } = req.body;
    const exams = await Exam.find({ courseId });
      res.status(200).json(exams)
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const addNewExam = async (req, res) => {
  try {
    const { courseId, examName, description, examDate, totalPoints } = req.body;
    const newExam = new Exam({
      courseId,
      examName,
      description,
      examDate,
      totalPoints,
    });
    const savedExam = await newExam.save();
    res.status(201).json(savedExam);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating exam", error: error.message });
  }
};



export const addOrEditExamSubmission = async (req, res) => {
  try {
    const { examId, studentId, pointsEarned, feedback } = req.body;
    
    // Check if the examId exists in the Exam collection
    const examExists = await Exam.exists({ _id: examId });
    if (!examExists) {
      return res.status(400).json({ message: 'Invalid examId' });
    }

    // Find the submission and update or create it if not found
    const submission = await ExamSubmission.findOneAndUpdate(
      { examId, studentId }, // Filter to find the correct submission
      { 
        examId, 
        studentId, 
        pointsEarned, 
        feedback, 
        submissionDate: Date.now() 
      }, // Update data
      { 
        new: true, // Return the new document after update
        upsert: true, // Create the document if it doesn't exist
        setDefaultsOnInsert: true // Use default values if creating a new document
      }
    );

    // Send back the created or updated submission
    res.status(200).json(submission);
  } catch (error) {
    res.status(400).json({ message: 'Error adding or updating submission', error: error.message });
  }
};




export const getExamSubmissionByStudentIdAndCourseId = async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    console.log(courseId)
    // Find all exams related to the course
    const exams = await Exam.find({ courseId });
    
    // Get the examIds from the exams
    const examIds = exams.map(exam => exam._id);
    // Find all exam submissions related to the student and those exams
    const submissions = await Promise.all(
      examIds.map(id => ExamSubmission.findOne({ studentId, examId: id }))
    );
    console.log(submissions)

    // Filter out null values in case there are no submissions for some exams
    const validSubmissions = submissions.filter(submission => submission !== null);
    
    return res.status(200).json(validSubmissions);

  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
