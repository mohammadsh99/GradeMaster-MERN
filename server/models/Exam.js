import mongoose from 'mongoose';

const examSchema = new mongoose.Schema({
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  examName: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  examDate: {
    type: Date,
    required: true,
  },
  totalPoints: {
    type: Number,
    required: true,
  },
});

export default mongoose.model('Exam', examSchema);