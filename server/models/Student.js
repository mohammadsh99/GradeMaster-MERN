import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  id: {
    type: String, // Define as String if you want custom unique IDs
    required: true,
    unique: true,
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  gender: {
    type: String,
    enum: ['M', 'F'],
  },
  phoneNumber: {
    type: String,
  },
  address: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
});

export default mongoose.model('Student', studentSchema);
