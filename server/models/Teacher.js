import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password : {
    type : String,
    require : true
  },
  phoneNumber: {
    type: String,
  },
  email:{
    type : String,
    require : true,
    unique : true
  }
});

export default mongoose.model('Teacher', teacherSchema);
