import React, { useEffect } from "react";
import {
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  ListItemIcon,
  Button,
} from "@mui/material";
import { AccountCircle } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import {
  getAllStudents,
  getStudentsByCourseId,
  deleteStudentFromCourse,
} from "../../../actions/students";

export default function StudentsList({ onItemClick }) {
  const students = useSelector((state) => state.student.students || []);
  const courseId = useSelector((state) => state.courses.currentCourseId);
  const dispatch = useDispatch();

  useEffect(() => {
    if (courseId) {
      dispatch(getStudentsByCourseId({ courseId }));
    }
  }, [courseId, dispatch]);

  const onDeleteClick = (student) => {
    dispatch(deleteStudentFromCourse({ studentId: student.id, courseId }))
      .then(() => {
        // Re-fetch the students list after successful deletion
        dispatch(getStudentsByCourseId({ courseId }));
      })
      .catch((error) => {
        console.error("Error deleting student:", error);
      });
  };

  if (!students || students.length === 0) {
    return <p>No students found.</p>;
  }

  return (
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
            display: "flex", // Add flex display to align button and content
            justifyContent: "space-between", // Space between student details and button
            alignItems: "center",
          }}
        >
          <ListItemButton onClick={() => onItemClick(student)}>
            <ListItemIcon>
              <AccountCircle />
            </ListItemIcon>
            <ListItemText
              primary={student.name}
              secondary={`ID: ${student.id}`}
              primaryTypographyProps={{ variant: "h6" }}
            />
          </ListItemButton>
          <Button
            variant="contained"
            color="error"
            onClick={() => onDeleteClick(student)}
            sx={{ marginLeft: "auto" }} // Align button to the right
          >
            Delete
          </Button>
        </ListItem>
      ))}
    </List>
  );
}
