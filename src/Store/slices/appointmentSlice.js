import { createSlice, Tuple } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
  error: null
}

const appointmentSlice = createSlice({
  name: "appointment",
  initialState,
  reducers:{
    setAppointmentStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    setAppointmentSuccess: (state,action) => {
      state.loading = false;
      state.data.push(action.payload)
    },
    setAppointmentFail: (state,action) => {
      state.loading = true;
      state.error = action.payload
    }
  }
})


export const {setAppointmentStart,setAppointmentSuccess,setAppointmentFail} = appointmentSlice.actions
export default appointmentSlice.reducer