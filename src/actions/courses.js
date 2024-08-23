import { createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api/api.js';
export const getAllCourses = createAsyncThunk("course/get",async (arg,thunkAPI)=>{
    try {
        const {data} = await api.fetchCourses(arg);
        console.log('here',data);
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})