import { createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api/api.js';

export const addEnrollment = createAsyncThunk('/enrollmet', async (arg,thunkAPI) =>{
    try {
        const {data} = await api.addEnrollment(arg);
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})


export const deleteEnrollment = createAsyncThunk('/enrollment/delete', async (arg,thunkAPI) =>{
    try {
        console.log('delete Enrolmment',arg)
        await api.deleteEnrollment(arg);
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
})