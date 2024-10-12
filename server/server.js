import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import teacherRoute from './routes/teacherRoute.js';
import courseRoute from './routes/courseRoute.js';
import studentRoute from './routes/studentRoute.js';
import attendanceRoute from './routes/attendanceRoute.js';
import assignmentRoute from './routes/assignmentRoute.js';
import examRoute from './routes/ExamRoute.js';
import enrollmetRoute from './routes/enrollmentRoute.js'
const app = express();
app.use(cors());
app.use(express.json());
dotenv.config();

const uriDatabse = process.env.MONGODB_URI;
const port = process.env.PORT;

app.use('/course',courseRoute);
app.use('/teacher',teacherRoute);
app.use('/student',studentRoute);
app.use('/attendance',attendanceRoute);
app.use('/assignment',assignmentRoute);
app.use('/exam',examRoute);
app.use('/enrollment',enrollmetRoute);

mongoose
  .connect(uriDatabse)
  .then(() => console.log("your connecting to database is success"))
  .catch((err) => console.log(err));


app.listen(port, () => {
  console.log(`Server is running on port ${port}`); 
}); 
