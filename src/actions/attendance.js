import { createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api/api.js';

export const getAllAttendancesByCourseIdAndDate = createAsyncThunk('/getAll',async (arg,thunkAPI)=>{
    try {
        console.log('arg from attendance action',arg)
        const {data} = await api.fetchAttendanceByCourseIdAndDate(arg);
        console.log('data from attendance action',data)
        return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})

export const putAttendaces = createAsyncThunk('/',async (arg,thunkAPI) => {
    try {
        console.log('put attendance',arg);
        const {data} = await api.putAttendaces(arg);
        return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})