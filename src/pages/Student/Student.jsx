import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getStudentInformations } from "../../actions/students";
import { clearStudentInformation } from "../../redux/studentReducer";

export default function Student() {
  const { studentId, studentName } = useParams();
  const dispatch = useDispatch();
  const studentCourses = useSelector((state) => state.student.currentStudentInformatin);

  const [showAttendance, setShowAttendance] = useState({});

  
  useEffect(() => {
    // Clear the previous student data
    dispatch(clearStudentInformation());
    // Fetch new student data
    dispatch(getStudentInformations({ studentId }));
  }, [dispatch, studentId]);

  const calculateTotalExamScore = (exams) => {
    if (!exams || exams.length === 0) return 0;

    const totalWeightedScore = exams.reduce((total, exam) => {
      const weightedScore = exam.score * (exam.totalPoints / 100);
      return total + weightedScore;
    }, 0);

    const totalPoints = exams.reduce((total, exam) => total + exam.totalPoints, 0);
    return (totalWeightedScore / totalPoints) * 100;
  };

  const calculateTotalAssignmentScore = (assignments) => {
    if (!assignments || assignments.length === 0) return 0;

    const totalWeightedScore = assignments.reduce((total, assignment) => {
      const weightedScore = assignment.score * (assignment.totalPoints / 100);
      return total + weightedScore;
    }, 0);

    const totalPoints = assignments.reduce((total, assignment) => total + assignment.totalPoints, 0);
    return (totalWeightedScore / totalPoints) * 100;
  };

  const calculateCourseTotalScore = (exams, assignments) => {
    const examScore = calculateTotalExamScore(exams);
    const assignmentScore = calculateTotalAssignmentScore(assignments);
    return examScore * 0.6 + assignmentScore * 0.4; // Adjust the weights as needed
  };

  const calculateOverallScore = (studentCourses) => {
    if (!studentCourses || studentCourses.length === 0) return 0;

    const totalWeightedScore = studentCourses.reduce((total, course) => {
      const courseTotalScore = calculateCourseTotalScore(course.exams, course.assignments);
      return total + (courseTotalScore * course.credits);
    }, 0);

    const totalCredits = studentCourses.reduce((total, course) => total + course.credits, 0);
    return totalWeightedScore / totalCredits;
  };

  const toggleAttendance = (courseName) => {
    setShowAttendance((prevState) => ({
      ...prevState,
      [courseName]: !prevState[courseName],
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-center">
            {studentName} ({studentId})
          </h1>
          <button
            onClick={handlePrint}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Print
          </button>
        </div>

        {studentCourses && studentCourses.length > 0 ? (
          studentCourses.map((course, index) => {
            const totalExamScore = calculateTotalExamScore(course.exams);
            const totalAssignmentScore = calculateTotalAssignmentScore(course.assignments);
            const totalScore = calculateCourseTotalScore(course.exams, course.assignments);

            return (
              <div key={index} className="mb-8">
                <h2 className="text-2xl font-semibold mb-2">{course.courseName}</h2>
                <p className="text-gray-600 mb-2">
                  Enrollment Date: {new Date(course.enrollmentDate).toLocaleDateString()}
                </p>
                <p className="text-gray-600 mb-2">Credits: {course.credits}</p>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-2">Exams</h3>
                  <div className="space-y-2">
                    {course.exams && course.exams.length > 0 ? (
                      course.exams.map((exam, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center bg-red-50 p-4 rounded-lg shadow-sm"
                        >
                          <span>{exam.name}</span>
                          <span className="font-bold text-lg">
                            {exam.score === 0 ? "No score recorded yet" : exam.score + ` (${exam.totalPoints}%)`}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-600">No exams recorded yet.</p>
                    )}
                    <p className="mt-4 text-lg font-semibold">
                      Total Exam Score: {totalExamScore.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-2">Assignments</h3>
                  <div className="space-y-2">
                    {course.assignments && course.assignments.length > 0 ? (
                      course.assignments.map((assignment, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center bg-blue-50 p-4 rounded-lg shadow-sm"
                        >
                          <span>{assignment.name}</span>
                          <span className="font-bold text-lg">
                            {assignment.score === 0 ? "No score recorded yet" : assignment.score + ` (${assignment.totalPoints}%)`}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-600">No assignments recorded yet.</p>
                    )}
                    <p className="mt-4 text-lg font-semibold">
                      Total Assignment Score: {totalAssignmentScore.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <button
                    onClick={() => toggleAttendance(course.courseName)}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                  >
                    {showAttendance[course.courseName] ? "Hide" : "Show"} Attendance
                  </button>
                  {showAttendance[course.courseName] && course.attendances && (
                    <div className="mt-4">
                      <h3 className="text-xl font-semibold mb-2">Attendances</h3>
                      <ul className="list-disc pl-5">
                        {course.attendances.map((attendance, idx) => (
                          <li key={idx} className="text-gray-600">
                            {new Date(attendance.date).toLocaleDateString()} -{" "}
                            {attendance.status ? "Present" : "Absent"}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                  <p className="text-lg font-semibold">Total Course Score: {totalScore.toFixed(2)}</p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-600">No courses found for this student.</p>
        )}
      </div>
    </div>
  );
}
