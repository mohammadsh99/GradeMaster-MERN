import { createAsyncThunk } from '@reduxjs/toolkit';

import * as api from '../api/api.js';

export const login = createAsyncThunk('teacher/login',async (arg,thunkAPI) =>{
    try {
        const {data} = await api.fetchTeacher(arg);
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error)
    }
});
