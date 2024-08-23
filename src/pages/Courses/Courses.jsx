import React, { useEffect } from 'react';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getAllCourses } from '../../actions/courses';
import { setCourseId, setCourseName } from '../../redux/coursesReducer';
import { deleteEnrollment } from '../../actions/enrollment';
import Modal from './Modal';

export default function Courses() {
  const navigate = useNavigate();
  const courses = useSelector(state => state.courses.myCourses);
  const teacherId = useSelector(state => state.teacher.id);
  const dispatch = useDispatch();
  const isLogin = useSelector((state) => state.teacher.isLogin);
  
  useEffect(() => {
    if (!isLogin) {
      navigate("/");
    }
  }, [isLogin, navigate]);
  const fetchCourses = () => {
    console.log("Fetching courses...");
    dispatch(getAllCourses({ teacherId }));
  };

  useEffect(() => {
    fetchCourses();
  }, [dispatch, teacherId]); 
  
  const handleCourseClick = (className, courseId) => {
    dispatch(setCourseId(courseId));
    dispatch(setCourseName(className));
    navigate(`/courses/${className}`);
  };

  const handleDeleteCourse = (courseId) => {
    dispatch(deleteEnrollment({ courseId })).then(() => {
      fetchCourses(); // Refresh courses after deletion
    });
  };

  console.log("Courses list:", courses); // Debugging: Check if courses list updates

  return (
    <div className="p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800">Courses</h1>
      <Modal onCourseAdded={fetchCourses} /> {/* Pass fetchCourses to Modal */}
      <div className="grid grid-cols-1 gap-4 mt-5">
        {courses.map((course, index) => (
          <div key={index} className="flex items-center justify-between">
            <Button
              variant="outlined"
              color="primary"
              className="w-full py-2 text-lg"
              sx={{
                borderRadius: '8px',
                borderWidth: '2px',
                '&:hover': {
                  backgroundColor: '#f0f4ff'
                }
              }}
              onClick={() => handleCourseClick(course.courseName, course._id)}
            >
              {course.courseName}
            </Button>
            <Button
              variant="contained"
              color="secondary"
              className="ml-4"
              onClick={() => handleDeleteCourse(course._id)}
            >
              Delete
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
