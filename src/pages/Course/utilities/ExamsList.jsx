import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  getExamsByCourseId,
  addExam,
  addExamSubmission,
  getExamSubmissionByStudentIdAndCourseId,
} from '../../../actions/exam';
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

export default function ExamsList() {
  const courseId = useSelector((state) => state.courses.currentCourseId);
  const students = useSelector((state) => state.student.students || []);
  const examsFromStore = useSelector((state) => state.assignment.exams || []);
  const examSubmissions = useSelector((state) => state.assignment.examSubmissions || []);
  const dispatch = useDispatch();

  const [state, setState] = useState({
    open: false,
    addOpen: false,
    selectedStudent: null,
    newExam: {
      examName: '',
      description: '',
      examDate: '',
      totalPoints: 100,
    },
    feedback: {},
    scores: {},
    submissions: [],
    exams: [], // Initialize exams as an empty array
  });

  // Fetch exams when courseId changes
  useEffect(() => {
    if (courseId) {
      dispatch(getExamsByCourseId({ courseId }));
    }
    
  }, [courseId, dispatch]);

  // Update local state when exams are fetched
  useEffect(() => {
    console.log(examsFromStore)
    setState((prevState) => ({
      ...prevState,
      exams: examsFromStore,
    }));
  }, [examsFromStore]);

  // Fetch exam submissions for the selected student
  useEffect(() => {
    if (state.selectedStudent && courseId) {
      dispatch(getExamSubmissionByStudentIdAndCourseId({
        studentId: state.selectedStudent.id,
        courseId,
      }));
    }
  }, [state.selectedStudent, courseId, dispatch]);

  const handleClickOpen = (student) => {
    setState((prevState) => ({
      ...prevState,
      selectedStudent: student,
      open: true,
      feedback: {},
      scores: {},
    }));

    // Fetch exam submissions for the selected student
    dispatch(getExamSubmissionByStudentIdAndCourseId({
      studentId: student.id,
      courseId,
    }));
  };

  const handleClose = () => {
    setState((prevState) => ({
      ...prevState,
      open: false,
      selectedStudent: null,
      feedback: {},
      scores: {},
    }));
  };

  const handleAddClickOpen = () => {
    setState((prevState) => ({
      ...prevState,
      addOpen: true,
    }));
  };

  const handleAddClose = () => {
    setState((prevState) => ({
      ...prevState,
      addOpen: false,
      newExam: {
        examName: '',
        description: '',
        examDate: '',
        totalPoints: 100,
      },
    }));
  };

  const handleScoreChange = (examId, value) => {
    const score = parseInt(value, 10);
    if (score >= 0 && score <= 100) {
      setState((prevState) => ({
        ...prevState,
        scores: {
          ...prevState.scores,
          [examId]: score,
        },
      }));
    } else {
      alert('Score must be between 0 and 100');
    }
  };

  const handleAddExam = () => {
    const { examName, description, examDate, totalPoints } = state.newExam;

    if (examName.trim() && examDate && totalPoints > 0) {
      const newExam = {
        courseId,
        examName,
        description,
        examDate,
        totalPoints,
      };

      dispatch(addExam(newExam))
        .then(() => {
          dispatch(getExamsByCourseId({ courseId }));
        })
        .then(() => {
          handleAddClose();
        })
        .catch((error) => {
          console.error("Failed to add exam:", error);
          alert("Failed to add exam. Please try again.");
        });
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleSubmitExam = (exam) => {
    const newSubmission = {
      studentId: state.selectedStudent.id,
      examId: exam._id,
      pointsEarned: state.scores[exam._id] || 0,
      feedback: state.feedback[exam._id] || '',
    };

    dispatch(addExamSubmission(newSubmission))
      .then(() => {
        // Update local state to include the new submission
        setState((prevState) => ({
          ...prevState,
          submissions: [...prevState.submissions, newSubmission],
        }));
      })
      .catch((error) => {
        console.error("Failed to submit exam:", error);
        alert("Failed to submit exam. Please try again.");
      });
  };

  const handleFeedbackChange = (examId, value) => {
    setState((prevState) => ({
      ...prevState,
      feedback: {
        ...prevState.feedback,
        [examId]: value,
      },
    }));
  };

  const handleExamChange = (field, value) => {
    setState((prevState) => ({
      ...prevState,
      newExam: {
        ...prevState.newExam,
        [field]: value,
      },
    }));
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Exams
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAddClickOpen}>
        Add New Exam
      </Button>
      <List>
        {students.map((student) => (
          <ListItem button key={student.id} onClick={() => handleClickOpen(student)}>
            <ListItemText primary={student.name} />
          </ListItem>
        ))}
      </List>
      <Dialog open={state.open} onClose={handleClose}>
        <DialogTitle>Exams for {state.selectedStudent?.name}</DialogTitle>
        <DialogContent>
          {state.exams.length === 0 ? (
            <Typography variant="body1">No exams available.</Typography>
          ) : (
            state.exams.map((exam) => {
              const existingSubmission = examSubmissions.find(submission =>
                submission.examId === exam._id &&
                submission.studentId === state.selectedStudent?.id
              );
              return (
                <div key={exam._id} style={{ marginBottom: '20px' }}>
                  <Typography variant="h6">{exam.examName}</Typography>
                  <Typography>{exam.totalPoints}%</Typography>
                  <TextField
                    label="Score"
                    type="number"
                    fullWidth
                    margin="normal"
                    value={state.scores[exam._id] || existingSubmission?.pointsEarned || ''}
                    onChange={(e) => handleScoreChange(exam._id, e.target.value)}
                    inputProps={{ min: 0, max: 100 }}
                  />
                  <TextField
                    label="Feedback"
                    multiline
                    rows={4}
                    fullWidth
                    margin="normal"
                    value={state.feedback[exam._id] || existingSubmission?.feedback || ''}
                    onChange={(e) => handleFeedbackChange(exam._id, e.target.value)}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleSubmitExam(exam)}
                  >
                    Submit
                  </Button>
                </div>
              );
            })
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={state.addOpen} onClose={handleAddClose}>
        <DialogTitle>Add New Exam</DialogTitle>
        <DialogContent>
          <TextField
            label="Exam Name"
            fullWidth
            margin="normal"
            value={state.newExam.examName}
            onChange={(e) => handleExamChange('examName', e.target.value)}
            required
          />
          <TextField
            label="Description"
            fullWidth
            margin="normal"
            value={state.newExam.description}
            onChange={(e) => handleExamChange('description', e.target.value)}
          />
          <TextField
            label="Exam Date"
            type="date"
            fullWidth
            margin="normal"
            value={state.newExam.examDate}
            onChange={(e) => handleExamChange('examDate', e.target.value)}
            InputLabelProps={{ shrink: true }}
            required
          />
          <TextField
            label="Total Points"
            type="number"
            fullWidth
            margin="normal"
            value={state.newExam.totalPoints}
            onChange={(e) => handleExamChange('totalPoints', e.target.value)}
            inputProps={{ min: 0 }}
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleAddClose} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleAddExam} color="primary">
            Add Exam
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}  