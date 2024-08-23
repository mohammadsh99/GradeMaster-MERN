import { createAsyncThunk } from "@reduxjs/toolkit";
import * as api from '../api/api.js';

export const addNewAssignment = createAsyncThunk('/assgiments',async (arg,thunkAPI) =>{
    try {
        console.log("arg from assigments",arg);
        const {data} = await api.addNewAssignment(arg)
        console.log("data from assigments",data);
        return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})


export const getAllAssignmentsByCourseId = createAsyncThunk('/assgiments/get',async (arg,thunkAPI) =>{
    try {
        
        const {data} = await api.getAllAssignmentsByCourseId(arg);
        
        return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})


export const getAllAssignmentsSubmissionByStudentId = createAsyncThunk('/assgiments/submission/get',async (arg,thunkAPI) =>{
    try {
        
        const {data} = await api.getSubmissionsByStudentId(arg);
        return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})

export const addAssignmentsSubmission = createAsyncThunk('/assgiments/submission/put',async (arg,thunkAPI) =>{
    try {
        console.log(arg)
        const {data} = await api.addSubmissions(arg);
        alert('Added Sucsess!!');
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})
