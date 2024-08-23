import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Table from "./utilities/Table";
import { useNavigate } from "react-router-dom";
// Mock data for students and scores
const students = [
  {
    id: 1,
    name: "John Doe",
    scores: { assignment1: 85, assignment2: 90, exam: 78 },
  },
  {
    id: 2,
    name: "Jane Smith",
    scores: { assignment1: 80, assignment2: 95, exam: 85 },
  },
  {
    id: 3,
    name: "Michael Brown",
    scores: { assignment1: 75, assignment2: 88, exam: 82 },
  },
];

const Course = () => { // Renamed Class to Course
  const [classStudents, setClassStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const courseId = useSelector(state => state.courses.currentCourseId);
  const courseName = useSelector(state => state.courses.courseName);
  const isLogin = useSelector((state) => state.teacher.isLogin);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin) {
      navigate("/");
    }
  }, [isLogin, navigate]);
  useEffect(() => {
    // Simulating API call delay with setTimeout (replace with actual fetch logic)
    setTimeout(() => {
      setClassStudents(students);
    }, 1000); // Simulating 1 second delay
  }, []);

  const handleStudentClick = (student) => {
    if (selectedStudent && selectedStudent.id === student.id) {
      setSelectedStudent(null); // Close scores if same student clicked again
    } else {
      setSelectedStudent(student); // Open scores for clicked student
    }
  };

  return (
    <div className="">
      <b>Course Id:</b> {courseId}
      <h1 className="flex justify-center  mb-[5%] text-5xl text-f">{courseName}</h1>
      <Table  />
    </div>
  );
};

export default Course;
