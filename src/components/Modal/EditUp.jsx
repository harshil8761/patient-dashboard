import React from "react";

const EditUp = ({openModal,setOpenModal}) => {
  if(!openModal) return null;
  return (
    <>
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh]">
          <div className="flex justify-between items-center border-b px-6 py-4">
            <h2 className="font-semibold text-lg">
              Edit Appointment for Dr. Rajesh
            </h2>
            <button onClick={() => setOpenModal(false)}  className="text-gray-500 cursor-pointer hover:text-black text-xl">✕</button>
          </div>

          <form className="p-6 space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Doctor Name*</label>
                <input
                  type="text"
                  value="Dr. Rajesh"
                  className="w-full border rounded-lg px-4 py-3 mt-1 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Choose a date*</label>
                <input
                  type="date"
                  value="2024-09-25"
                  className="w-full border rounded-lg px-4 py-3 mt-1 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Time*</label>
                <input
                  type="time"
                  value="10:00"
                  className="w-full border rounded-lg px-4 py-3 mt-1 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Injury</label>
                <input
                  type="text"
                  value="Fever"
                  className="w-full border rounded-lg px-4 py-3 mt-1 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Status</label>
                <select className="w-full border rounded-lg px-4 py-3 mt-1 outline-none focus:ring-2 focus:ring-blue-500">
                  <option selected>Completed</option>
                  <option>Upcoming</option>
                  <option>Cancelled</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-500">Location</label>
                <input
                  type="text"
                  value="Room 101, Main Clinic"
                  className="w-full border rounded-lg px-4 py-3 mt-1 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-blue-600 font-medium">Notes</label>
              <textarea
                rows="4"
                className="w-full border-2 border-blue-500 rounded-lg px-4 py-3 mt-1 outline-none"
              >
                Patient has a history of allergies...
              </textarea>
            </div>

            <div className="flex gap-3 pt-2">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700">
                Save
              </button>
              <button
                type="button"
                className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditUp;
