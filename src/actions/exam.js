import { createAsyncThunk } from "@reduxjs/toolkit";
import * as api from '../api/api.js';

export const getExamsByCourseId = createAsyncThunk('/exam/get', async (arg,thunkAPI) =>{
    try {
        
        const {data} = await api.getExams(arg);
        
        return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
});

export const addExam = createAsyncThunk('/exam/add',async  (arg,thunkAPI) =>{
    try {
        const {data} = await api.addExam(arg);
        data ? alert('the exam add susccesful') : alert('ecam add failed')
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
});

export const addExamSubmission = createAsyncThunk('/exam/add/sub',async (arg,thunkAPI)=>{
    try {
        console.log(arg)
        const {data} = await api.addExamSubmission(arg);
        data ? alert('the exam submisiion add susccesful') : alert('failed in add submission exam');
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})


export const getExamSubmissionByStudentIdAndCourseId = createAsyncThunk('/exam/submiision/get', async (arg,thunkAPI) =>{
    try {
        console.log('arg',arg)
        const {data} = await api.getExamSubmission(arg);
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})