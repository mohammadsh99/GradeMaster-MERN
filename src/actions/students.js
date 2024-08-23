import { createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api/api.js';
export const getAllStudents = createAsyncThunk('student/', async (arg,thunkAPI) => {
    try {
        const {data} = await api.fetchStudents();
        return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})

export const getStudentsByCourseId = createAsyncThunk('/student',async (arg, thunkAPI) =>{
    try {
        const {data} = await api.fetchStudentsByCourseId(arg);
        console.log('students data', data)
        return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
}) 

export const getStudentInformations = createAsyncThunk('/student/getinfo',async (arg, thunkAPI) =>{
    try {
        
        const {data} = await api.getStudentInformations(arg);
        
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})


export const deleteStudentFromCourse = createAsyncThunk('/student/delete/course', async (arg,thunkAPI) =>{
    try {
        const {data} = await api.deleteStudentFromCourse(arg);
        console.log(data)
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})