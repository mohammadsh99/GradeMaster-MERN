import { createSlice } from "@reduxjs/toolkit";
import { login } from "../actions/auth";


const teacher = createSlice({
  name: "teacher",
  initialState: {
    id : "",
    firstName: "",
    lastName : "",
    email:"",
    phone:"",
    isLogin: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.id = action.payload._id;
        state.firstName = action.payload.firstName;
        state.lastName = action.payload.lastName;
        state.email = action.payload.email;
        state.phone = action.payload.phone;
        state.isLogin = true;
      })
      .addCase(login.rejected, (state, action) => {
        alert('Error : Somthing Wrong: ',action.payload);
        location.reload();
      })
  },
});

export default teacher.reducer
