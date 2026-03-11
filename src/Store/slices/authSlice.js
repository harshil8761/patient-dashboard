import { createSlice } from "@reduxjs/toolkit";
import { registerUser, loginUser } from "../../Services/authService";

const authSlice = createSlice({
  name: "auth",
  initialState:{
    user: null,
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null
  },
  reducers:{
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending,(state)=>{
        state.loading= true;
      })
      .addCase(registerUser.fulfilled,(state,action)=>{
        state.loading= false;
        state.user= action.payload;
      })
      .addCase(registerUser.rejected,(state,action)=>{
        state.loading= false;
        state.error= action.error.message;
      })
      .addCase(loginUser.pending,(state)=>{
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled,(state,action)=>{
        state.loading = false;
        state.user = action.payload.user || action.payload;
        state.token = action.payload.token || action.payload.accessToken;
        if (state.token) {
          localStorage.setItem("token", state.token);
        }
      })
      .addCase(loginUser.rejected,(state,action)=>{
        state.loading = false;
        state.error = action.error.message;
      })
  }
})

export const {logout} = authSlice.actions
export default authSlice.reducer