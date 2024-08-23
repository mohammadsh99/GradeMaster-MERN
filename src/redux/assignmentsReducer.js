import { createSlice } from "@reduxjs/toolkit";
import { getAllAssignmentsByCourseId, addNewAssignment, getAllAssignmentsSubmissionByStudentId } from "../actions/assignment";
import { getExamsByCourseId, getExamSubmissionByStudentIdAndCourseId } from "../actions/exam";


const assignment = createSlice({
    name : 'assignment',
    initialState:{
        assignments : [],
        submissions : [],
        exams : [],
        examSubmissions : []
    },
    reducers:{},
    extraReducers : (builder) =>{
        builder
        .addCase(getAllAssignmentsByCourseId.fulfilled,(state,action) =>{
            state.assignments = action.payload
        })
        .addCase(getAllAssignmentsByCourseId.rejected,(state,action) =>{
            console.log(action.payload)
        })

        .addCase(addNewAssignment.fulfilled,(state,action) =>{
            alert('The Assigment Added!!')
        })
        .addCase(addNewAssignment.rejected,(state,action) =>{
            alert(action.payload)
        })

        .addCase(getAllAssignmentsSubmissionByStudentId.fulfilled,(state,action) =>{
            state.submissions = action.payload;
            // alert('Fetch Submission Success!')
        })
        .addCase(getAllAssignmentsSubmissionByStudentId.rejected,(state,action) =>{
            alert(action.payload)
        })


        .addCase(getExamsByCourseId.fulfilled,(state,action)=>{
            state.exams = action.payload
            
        })
        // .addCase(getExamsByCourseId.rejected, (state,action)=>{
        //     alert('Error To get exams ',action.payload);
        // })

        .addCase(getExamSubmissionByStudentIdAndCourseId.fulfilled, (state, action) =>{
            console.log('action payload', action.payload)
            state.examSubmissions = action.payload;
        })
        // .addCase(getExamSubmissionByStudentIdAndCourseId.rejected, (state,action) =>{
        //     alert('Error in get exam submission',action.payload);
        // })
    }
})

export default assignment.reducer;