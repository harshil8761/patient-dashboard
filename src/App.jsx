import React, { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./Pages/Auth/Login";
import PatientLayout from "./components/Layout/PatientLayout";
import BookAppointment from "./Pages/Patient/BookAppointment";
import TodayAppointment from "./Pages/Patient/TodayAppointment";
import DashBoard from "./Pages/Patient/DashBoard";
import UpAppointment from "./Pages/Patient/UpAppointment";
import Layout from "./components/Layout/Layout";
import Prescriptions from "./Pages/Patient/Prescriptions";
import Billing from "./Pages/Patient/Billing";
import Register from "./Pages/Auth/Register";
import ProtectedRoute from "./components/Layout/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import Profile from "./Pages/Patient/Profile";

const App = () => {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <BrowserRouter>
      <ToastContainer position="bottom-right" autoClose={3000} />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route element={<Layout
            open={open} setOpen={setOpen} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}
          />}>
            <Route path="patient" element={<ProtectedRoute><PatientLayout 
            mobileOpen={mobileOpen} open={open}
            /></ProtectedRoute>}>
              <Route index element={<DashBoard />} />
              <Route path="book" element={<BookAppointment />} />
              <Route path="up" element={<UpAppointment />} />
              <Route path="today" element={<TodayAppointment />} />
              <Route path="Prescription" element={<Prescriptions />} />
              <Route path="bill" element={<Billing />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
