import axios from "axios";
const url = `${import.meta.env.VITE_SERVER_URL}`;

export const fetchTeacher = (body) => axios.post(`${url}/teacher/login`,body);

export const fetchCourses = (body) => axios.post(`${url}/course/fetch`,body);

export const fetchStudents = () => axios.get(`${url}/student`);
export const getStudentInformations = (body) => axios.post(`${url}/student/getinfo`,body)
export const deleteStudent = (body) =>  axios.post(`${url}/student/delete`,body)
export const deleteStudentFromCourse = (body) => axios.post(`${url}/student/delete/course`,body)

// Attendance api's
export const fetchAttendanceByCourseId = (body) => axios.post(`${url}/attendance/getAll`,body);
export const fetchStudentsByCourseId = (body) => axios.post(`${url}/student/id`,body);
export const fetchAttendanceByCourseIdAndDate = (body) => axios.post(`${url}/attendance/getAll`,body);
export const putAttendaces = (body) => axios.put(`${url}/attendance`,body);

// Assigmnets api's
export const addNewAssignment = (body) => axios.post(`${url}/assignment`, body);
export const getAllAssignmentsByCourseId = (body) => axios.post(`${url}/assignment/get`, body);
export const getSubmissionsByStudentId = (body) => axios.post(`${url}/assignment/submission/get`,body);
export const addSubmissions = (body) => axios.post(`${url}/assignment/submission/add`,body);

// Exams api's
export const getExams = (body) => axios.post(`${url}/exam/get/`,body);
export const addExam = (body) => axios.post(`${url}/exam/add`,body);
export const addExamSubmission = (body) => axios.post(`${url}/exam/add/submission`,body);
export const getExamSubmission = (body) => axios.post(`${url}/exam/submission/get`,body);


// Enrollment api's
export const addEnrollment = (body) => axios.post(`${url}/enrollment`,body);
export const deleteEnrollment = (body) => axios.post(`${url}/enrollment/delete`, body);