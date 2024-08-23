import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Home from './pages/Home/Home';
import Course from './pages/Course/Course';
import Coursers from './pages/Courses/Courses';
import Navbar from './components/UI/Navbar';
import Students from './pages/Students/Students';
import Student from './pages/Student/Student';
import { useSelector } from 'react-redux';
function App() {
  const courseId = useSelector(state => state.courses.currentCourseId);
  console.log(courseId);
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/courses" element={<Coursers />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/:studentId/:studentName" element={<Student />} />
        <Route path="/courses/:className" element={<Course/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
