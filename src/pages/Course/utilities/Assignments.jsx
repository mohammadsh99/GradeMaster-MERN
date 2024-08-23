import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getAllAssignmentsByCourseId, addNewAssignment, getAllAssignmentsSubmissionByStudentId, addAssignmentsSubmission } from '../../../actions/assignment';
import {
  List,
  ListItem,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
} from '@mui/material';

export default function Assignments() {
  const [open, setOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const dispatch = useDispatch();
  const [newAssignment, setNewAssignment] = useState({
    assignmentName: '',
    description: '',
    dueDate: '',
    totalPoints: 100,
  });

  const [feedback, setFeedback] = useState({});
  const [scores, setScores] = useState({});
  const courseId = useSelector((state) => state.courses.currentCourseId);
  const students = useSelector((state) => state.student.students || []);
  const assignments = useSelector((state) => state.assignment.assignments);
  const submissions = useSelector((state) => state.assignment.submissions);

  useEffect(() => {
    dispatch(getAllAssignmentsByCourseId({ courseId }));
  }, [dispatch, courseId]);

  const handleClickOpen = (student) => {
    setSelectedStudent(student);
    dispatch(getAllAssignmentsSubmissionByStudentId({ studentId: student.id }));
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedStudent(null);
    setFeedback({});
    setScores({});
  };

  const handleAddClickOpen = () => {
    setAddOpen(true);
  };

  const handleAddClose = () => {
    setAddOpen(false);
    setNewAssignment({
      assignmentName: '',
      description: '',
      dueDate: '',
      totalPoints: 100,
    });
  };

  const handleFeedbackChange = (assignment, value) => {
    setFeedback({ ...feedback, [assignment]: value });
  };

  const handleScoreChange = (assignment, value) => {
    const score = parseInt(value, 10);
    if (score >= 0 && score <= 100) {
      setScores({ ...scores, [assignment]: score });
    } else {
      alert('Score must be between 0 and 100');
    }
  };

  const handleAddAssignment = () => {
    if (
      newAssignment.assignmentName.trim() &&
      newAssignment.dueDate &&
      newAssignment.totalPoints > 0
    ) {
      const assignmentToAdd = { ...newAssignment, courseId };
      dispatch(addNewAssignment(assignmentToAdd)).then(() => {
        dispatch(getAllAssignmentsByCourseId({ courseId }));
      });
      handleAddClose();
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleNewAssignmentChange = (field, value) => {
    setNewAssignment({ ...newAssignment, [field]: value });
  };

  const handleSubmitAssignment = (assignment) => {
    const assignmentSubmission = {
      assignmentId: assignment._id,
      studentId: selectedStudent.id,
      submissionDate: new Date(),
      pointsEarned: scores[assignment._id] || 0,
      feedback: feedback[assignment._id] || '',
    };
    console.log(assignmentSubmission)
    // Dispatch action to save the assignment submission (create this action in your Redux setup)
    dispatch(addAssignmentsSubmission(assignmentSubmission)).then(() => {
      dispatch(getAllAssignmentsSubmissionByStudentId({ studentId: selectedStudent.id }))
      //handleClose();
    });
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Assignments
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAddClickOpen}>
        Add New Assignment
      </Button>
      <List>
        {students.map((student) => (
          <ListItem button key={student._id} onClick={() => handleClickOpen(student)}>
            <ListItemText primary={student.name} />
          </ListItem>
        ))}
      </List>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Assignments for {selectedStudent?.name}</DialogTitle>
        <DialogContent>
          {assignments.map((assignment) => {
            const submission = submissions.find((sub) => sub.assignmentId === assignment._id && sub.studentId === selectedStudent?.id) || {};
            return (
              <div key={assignment._id} style={{ marginBottom: '20px' }}>
                <Typography variant="h6">{assignment.assignmentName}</Typography>
                %{assignment.totalPoints}
                <TextField
                  label="Score"
                  type="number"
                  fullWidth
                  margin="normal"
                  value={scores[assignment._id] || submission.pointsEarned || ''}
                  onChange={(e) => handleScoreChange(assignment._id, e.target.value)}
                  inputProps={{ min: 0, max: 100 }}
                />
                <TextField
                  label="Feedback"
                  multiline
                  rows={4}
                  fullWidth
                  margin="normal"
                  value={feedback[assignment._id] || submission.feedback || ''}
                  onChange={(e) => handleFeedbackChange(assignment._id, e.target.value)}
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleSubmitAssignment(assignment)}
                >
                  Submit
                </Button>
              </div>
            );
          })}
        </DialogContent>
        <DialogActions>
          {/* <Button onClick={handleClose} color="primary">
            Save
          </Button> */}
          <Button onClick={handleClose} color="secondary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={addOpen} onClose={handleAddClose}>
        <DialogTitle>Add New Assignment</DialogTitle>
        <DialogContent>
          <TextField
            label="Assignment Name"
            fullWidth
            margin="normal"
            value={newAssignment.assignmentName}
            onChange={(e) => handleNewAssignmentChange('assignmentName', e.target.value)}
            required
          />
          <TextField
            label="Description"
            fullWidth
            margin="normal"
            value={newAssignment.description}
            onChange={(e) => handleNewAssignmentChange('description', e.target.value)}
          />
          <TextField
            label="Due Date"
            type="date"
            fullWidth
            margin="normal"
            value={newAssignment.dueDate}
            onChange={(e) => handleNewAssignmentChange('dueDate', e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
            InputProps={{ inputProps: { min: today } }}
            required
          />
          <TextField
            label="Total Points"
            type="number"
            fullWidth
            margin="normal"
            value={newAssignment.totalPoints}
            onChange={(e) => handleNewAssignmentChange('totalPoints', e.target.value)}
            inputProps={{ min: 0, max: 100 }}
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleAddAssignment} color="primary">
            Add
          </Button>
          <Button onClick={handleAddClose} color="secondary">
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
