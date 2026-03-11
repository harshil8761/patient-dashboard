import { createAsyncThunk } from "@reduxjs/toolkit";

// export const registerUser = (userData) => async (dispatch) => {
//   try {
//     dispatch(registerStart())
//     const res = await fetch("https://facetious-xiao-inorganic.ngrok-free.dev/api/v1/users/register",{
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(userData)
//     })
//     const data = await res.json();
//     console.log(data);
//     dispatch(registerSuccess(data))
//     return {success: true,data}
//   } catch (error) {
//     dispatch(registerFail(error.message))
//     return {success: false,message:error.message}
//   }
// }

export const registerUser = createAsyncThunk("auth/register", async (userData) => {
  const response = await fetch("https://facetious-xiao-inorganic.ngrok-free.dev/api/v1/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });
  const data = await response.json();
  console.log(data);
  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }
  return data;
});

export const loginUser = createAsyncThunk("auth/login", async (userData) => {
  const response = await fetch("https://facetious-xiao-inorganic.ngrok-free.dev/api/v1/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });
  const data = await response.json();
  console.log(data);
  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }
  return data;
});
