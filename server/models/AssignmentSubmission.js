import mongoose from 'mongoose';

const assignmentSubmissionSchema = new mongoose.Schema({
  assignmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assignment',
    required: true,
  },
  studentId: {
    type: String,
    ref: 'Student',
    required: true,
  },
  submissionDate: {
    type: Date,
    default: Date.now,
  },
  pointsEarned: {
    type: Number,
  },
  feedback: {
    type: String,
  },
});

export default mongoose.model('AssignmentSubmission', assignmentSubmissionSchema);
