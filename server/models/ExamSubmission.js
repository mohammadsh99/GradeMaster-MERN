import mongoose from 'mongoose';

const examSubmissionSchema = new mongoose.Schema({
  examId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exam',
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

export default mongoose.model('ExamSubmission', examSubmissionSchema);
