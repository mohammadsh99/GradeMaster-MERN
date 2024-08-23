import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    ref: 'Student',
    required: true,
  },
  courseId: {
    type: String,
    ref: 'Course',
    required: true,
  },
  enrollmentDate: {
    type: Date,
    default: Date.now,
  },
  finalGrade: {
    type: Number,
    default : null
  },
});

export default mongoose.model('Enrollment', enrollmentSchema);
