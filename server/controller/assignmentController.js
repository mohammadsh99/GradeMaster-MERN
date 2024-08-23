import Assignment from '../models/Assignment.js'; // Ensure the path is correct based on your project structure
import AssignmentSubmission from '../models/AssignmentSubmission.js';
// Controller function to add a new assignment
export const addNewAssignment = async (req, res) => {
  try {
    const { courseId, assignmentName, description, dueDate, totalPoints } = req.body;

    // Create a new assignment
    const newAssignment = new Assignment({
      courseId,
      assignmentName,
      description,
      dueDate,
      totalPoints,
    });

    // Save the new assignment to the database
    const savedAssignment = await newAssignment.save();

    // Return the saved assignment as the response
    res.status(201).json(savedAssignment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllAssignmentByCourseId = async (req,res) =>{
  try {
    const {courseId} = req.body;
    const assignments =  await Assignment.find({courseId});
    assignments ? res.status(200).json(assignments) : res.status(400).json({message : 'The Assigments Dont found.'})
  } catch (error) {
    res.status(400).json(error)
  }
}

export const addOrUpdateAssignmentSubmission = async (req, res) => {
  try {
    const { assignmentId, studentId, submissionDate, pointsEarned, feedback } = req.body;

    // Check if the assignmentId exists in the Assignment collection
    const assignmentExists = await Assignment.exists({ _id: assignmentId });

    if (!assignmentExists) {
      return res.status(400).json({ message: 'Invalid assignmentId' });
    }

    const submission = await AssignmentSubmission.findOneAndUpdate(
      { assignmentId, studentId },
      { assignmentId, studentId, submissionDate, pointsEarned, feedback },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(200).json(submission);
  } catch (error) {
    res.status(400).json({ message: 'Error adding or updating submission', error: error.message });
  }
};

export const  getAssignmentSubmission = async (req,res) =>{
  try {
    const {studentId} = req.body;
    const sub = await AssignmentSubmission.find({studentId});
    sub ? res.status(200).json(sub) : res.status(400).json({message : 'The Assigments sumbmition Dont found.'})
  } catch (error) {
    res.status(400).json(error)
  }
}