import { createSlice } from "@reduxjs/toolkit";
import { getAllCourses } from "../actions/courses";

const courses = createSlice({
    name: 'courses',
    initialState: {
        myCourses: [],
        currentCourseId : null,
        courseName : null
    },
    reducers: {
        setCourseId : (state,action) =>{
            state.currentCourseId = action.payload;
        },
        setCourseName : (state,action) => {
            state.courseName = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(getAllCourses.fulfilled, (state, action) => {
            state.myCourses = action.payload
        })
        .addCase(getAllCourses.rejected, (state, action) => {
            // Handle the rejection if needed
        });
    }
});
export const {setCourseId, setCourseName} = courses.actions;
export default courses.reducer;
