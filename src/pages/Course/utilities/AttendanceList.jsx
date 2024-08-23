import React, { useEffect, useState } from "react";
import {
  getAllAttendancesByCourseIdAndDate,
  putAttendaces,
} from "../../../actions/attendance";
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Checkbox,
  Button,
  TextField,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";

export default function AttendanceList() {
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState("");
  const [firstDayEnrollment,setFirstDayEnrollment] = useState(null);
  const courseId = useSelector((state) => state.courses.currentCourseId);
  const students = useSelector((state) => state.student.students || []);
  const attendances = useSelector((state) => state.student.attendance || []);
  const dispatch = useDispatch();

  useEffect(() => {
    // Initialize attendance state based on attendances from the store
    const initialAttendance = {};
    attendances.forEach((record) => {
      initialAttendance[record.studentId] = record.status;
    });
    setAttendance(initialAttendance);
  }, [attendances]);

  const handleCheckboxChange = (student) => {
    const currDate = new Date(date);
    const enrollmentDate = new Date(student.enrollmentDate);
  
    // Normalize both dates to midnight
    currDate.setHours(0, 0, 0, 0);
    enrollmentDate.setHours(0, 0, 0, 0);
  
    console.log(currDate.toISOString(), enrollmentDate.toISOString());
  
    // if (currDate < enrollmentDate) {
    //   return alert(`This student enrolled in this course on ${enrollmentDate.toISOString().split('T')[0]}`);
    // }
  
    setAttendance((prevAttendance) => ({
      ...prevAttendance,
      [student.id]: !prevAttendance[student.id],
    }));
  };
  

  const handleDateChange = (event) => {
    const newDate = event.target.value;
    setDate(newDate);
    const body = {
      courseId,
      date: newDate,
    };
    dispatch(getAllAttendancesByCourseIdAndDate(body));
  };

  const handleSubmit = () => {
    if (!date) {
      alert("Please enter a date.");
      return;
    }
    
    const attendanceData = students.map((student) => ({
      studentId: student.id,
      courseId,
      name: student.name,
      date,
      status: attendance[student.id] || false,
    }));

    dispatch(putAttendaces({ attendances: attendanceData }));
  };

  const today = new Date().toISOString().split("T")[0]; // Get today's date in YYYY-MM-DD format
  
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Attendance List</h1>
      <TextField
        label="Date"
        type="date"
        value={date}
        onChange={handleDateChange}
        sx={{ marginBottom: 2, width: "100%" }}
        InputLabelProps={{ shrink: true }}
        InputProps={{ inputProps: { max: today } }} // Restrict the date to today or earlier
      />
      <List
        dense
        sx={{ bgcolor: "background.paper", width: "100%", maxWidth: "100%" }}
      >
        {students.map((student) => (
          <ListItem
            key={student.id}
            sx={{
              backgroundColor: "#f3f3f3",
              borderRadius: 2,
              marginBottom: 2,
              "&:hover": {
                backgroundColor: "#e0e0e0",
              },
              width: "100%",
            }}
          >
            <ListItemIcon>
              <Checkbox
                edge="start"
                checked={attendance[student.id] || false}
                tabIndex={-1}
                disableRipple
                onChange={() => handleCheckboxChange(student)}
              />
            </ListItemIcon>
            <ListItemText primary={student.name} />
          </ListItem>
        ))}
      </List>
      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        sx={{ marginTop: 2 }}
      >
        Submit Attendance
      </Button>
    </div>
  );
}
