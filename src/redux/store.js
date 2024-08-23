import { configureStore } from "@reduxjs/toolkit";
import teacherReducer from "./teacherReducer";
import coursesReducer from "./coursesReducer";
import studentReducer from "./studentReducer";
import assignmentReducer from "./assignmentsReducer"
export default configureStore({
  reducer: {
    teacher: teacherReducer,
    courses: coursesReducer,
    student: studentReducer,
    assignment : assignmentReducer
  },
});
