import { createSlice } from "@reduxjs/toolkit";
import { getAllStudents, getStudentsByCourseId, getStudentInformations } from "../actions/students";
import { getAllAttendancesByCourseIdAndDate, putAttendaces } from "../actions/attendance";
const student = createSlice({
    name: 'student',
    initialState: {
        students: [],
        allStudents : [],
        currentStudentInformatin : [],
        currentStudent : null,
        attendance: [],
        enrollmentDate : null
    },
    reducers: {
        clearStudentInformation : (state,action) =>{
            state.currentStudentInformatin = null;
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(getAllStudents.fulfilled, (state, action) => {
            state.allStudents = action.payload;
        })
        .addCase(getStudentsByCourseId.fulfilled, (state, action) => {
            state.students = action.payload.students;
        })
        .addCase(getStudentsByCourseId.rejected,(state,action)=>{
            console.log(action.error);
        })

        .addCase(getAllAttendancesByCourseIdAndDate.fulfilled,(state,action) =>{
            console.log('payload from attendace reducer', action.payload)
            state.attendance = action.payload
        })


        .addCase(putAttendaces.fulfilled,(state,action) =>{
            state.attendance = action.payload;
            alert('The Sumbtion Success')
        })
        .addCase(putAttendaces.rejected,(state,action) =>{
            
            alert('The Sumbtion Failed')
        })

        .addCase(getStudentInformations.fulfilled,(state,action) =>{
            state.currentStudentInformatin = [];
            state.currentStudentInformatin = action.payload;
            console.log('reducer student info',state.currentStudentInformatin);
        })
        
    }
});

export const {clearStudentInformation} = student.actions
export default student.reducer;
