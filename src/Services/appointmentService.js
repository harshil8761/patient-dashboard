import { setAppointmentFail, setAppointmentStart, setAppointmentSuccess } from "../Store/slices/appointmentSlice"

export const addAppointment = (addData) => async (dispatch) => {
  try{
    dispatch(setAppointmentStart())
    const res = await fetch("https://facetious-xiao-inorganic.ngrok-free.dev/api/v1/appointments/create-appointment",{
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addData)
    })
    const data = await res.json();
    if (!res.ok) {
      dispatch(setAppointmentFail(data.message))
      return{success:false,message: data.message}
    }
    dispatch(setAppointmentSuccess(data))
    return {success:true,data}
  }catch(err){
    dispatch(setAppointmentFail(err.message))
    return {success: false,message: err.message}
  }
}