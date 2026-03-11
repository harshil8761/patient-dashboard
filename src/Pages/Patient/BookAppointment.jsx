import React, { useState } from "react";
import { addAppointment } from "../../Services/appointmentService";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    gender: "",
    address: "",
    email: "",
    date_of_birth: "",
    department: "",
    appointment_date: "",
    time: "",
    injury: "",
  });
  const dispatch = useDispatch();

  const validate = () => {
    if (!formData.firstName) {
      alert("First name required");
      return false;
    }

    if (!formData.phone) {
      alert("Phone required");
      return false;
    }

    if (formData.phone.length !== 10) {
      alert("Phone must be 10 digits");
      return false;
    }

    if (!formData.appointment_date) {
      alert("Select appointment date");
      return false;
    }

    if (!formData.time) {
      alert("Select time");
      return false;
    }

    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const result = await dispatch(addAppointment(formData));
    console.log(result);
    if (!result.success) {
      toast.error(result.message);
    } else {
      toast.success("Appointment Sent Successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        gender: "",
        address: "",
        email: "",
        date_of_birth: "",
        department: "",
        appointment_date: "",
        time: "",
        injury: "",
      });
    }
  };

  return (
    <div className="max-w-8xl mx-auto bg-white rounded-2xl shadow p-2 md:p-8">
      <h2 className="text-xl font-semibold mb-6">Book Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="border rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="First name*"
          />
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="border rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Last name"
          />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="border rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <input
            className="border border-red-400 rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-red-400"
            placeholder="Mobile*"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <textarea
          rows="3"
          className="w-full border rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
        ></textarea>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="email"
            className="border rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Email*"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="date"
            name="date_of_birth"
            value={formData.date_of_birth}
            onChange={handleChange}
            className="border rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <h3 className="font-semibold pt-2">Appointment Details</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="border rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Consulting Doctor*</option>
            <option>Dr. Joan</option>
          </select>
          <input
            type="date"
            name="appointment_date"
            value={formData.appointment_date}
            onChange={handleChange}
            className="border rounded-lg px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <p className="text-sm mb-2">Time Of Appointment:</p>

          <div className="flex flex-wrap gap-2">
            {["10:30-11:00", "11:00-11:30", "11:30-12:00", "12:00-12:30"].map(
              (t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setFormData((p) => ({ ...p, time: t }))}
                  className={`border rounded-full px-4 py-2 text-sm ${
                    formData.time === t ? "bg-blue-500 text-white" : ""
                  }`}
                >
                  {t}
                </button>
              ),
            )}
          </div>
        </div>

        <textarea
          rows="3"
          name="injury"
          value={formData.injury}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Injury/Condition"
        ></textarea>

        {/* <textarea
            rows="3"
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Note"
          ></textarea> */}

        {/* <div className="border-2 border-dashed rounded-xl p-6 text-center">
            <input type="file" className="mx-auto mb-2" />
            <p className="text-sm text-gray-500">
              Choose file or drag and drop here
            </p>
          </div> */}

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-full cursor-pointer"
          >
            Submit
          </button>
          {/* <button
              type="button"
              className="bg-red-600 text-white px-6 py-2 rounded-full"
            >
              Cancel
            </button> */}
        </div>
      </form>
    </div>
  );
};

export default BookAppointment;
