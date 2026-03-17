
import AssignmentSubmission from "../models/AssignmentSubmission";
import ExamSubmission from "../models/ExamSubmission";
export const calculateStudentAverage = async (studentId, courseId) => {
  try {
    // Fetch all assignment submissions for the student in the course
    const assignmentSubmissions = await AssignmentSubmission.find({ studentId }).populate({
      path: 'assignmentId',
      match: { courseId },
    });

    // Filter valid assignment submissions
    const validAssignmentSubmissions = assignmentSubmissions.filter(sub => sub.assignmentId);

    // Calculate the weighted score for each assignment submission
    const assignmentScores = validAssignmentSubmissions.map(sub => {
      const weight = sub.assignmentId.totalPoints / 100; // Convert totalPoints to a percentage weight
      return sub.pointsEarned * weight;
    });

    // Calculate the average score for assignments
    const assignmentAverage = assignmentScores.length
      ? assignmentScores.reduce((acc, val) => acc + val, 0) / assignmentScores.length
      : 0;

    // Fetch all exam submissions for the student in the course
    const examSubmissions = await ExamSubmission.find({ studentId }).populate({
      path: 'examId',
      match: { courseId },
    });

    // Filter valid exam submissions
    const validExamSubmissions = examSubmissions.filter(sub => sub.examId);

    // Calculate the weighted score for each exam submission
    const examScores = validExamSubmissions.map(sub => {
      const weight = sub.examId.totalPoints / 100; // Convert totalPoints to a percentage weight
      return sub.pointsEarned * weight;
    });

    // Calculate the average score for exams
    const examAverage = examScores.length
      ? examScores.reduce((acc, val) => acc + val, 0) / examScores.length
      : 0;

    // Calculate the final average between assignments and exams
    const finalAverage = (assignmentAverage + examAverage) / 2;

    return finalAverage;
  } catch (error) {
    console.error('Error calculating average:', error);
    throw error;
  }
};
