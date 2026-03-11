import React, { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { MdDeleteForever } from "react-icons/md";
import EditUp from "../../components/Modal/EditUp";

const UpAppointment = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <div className="bg-white rounded-2xl shadow">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 border-b">
          <h2 className="text-lg font-semibold">Upcoming Appointments</h2>

          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-full md:w-64">
            <span className="mr-2 text-gray-500">🔍</span>
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-250 w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" />
                </th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Injury</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Notes</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr className="hover:bg-gray-50 align-middle">
                <td className="px-4 py-3">
                  <input type="checkbox" />
                </td>
                <td className="px-4 py-3 font-medium whitespace-nowrap">
                  Dr. Rajesh
                </td>
                <td className="px-4 py-3 whitespace-nowrap">09/25/2024</td>
                <td className="px-4 py-3 whitespace-nowrap text-blue-600 font-medium">
                  ⏰ 10:00 AM
                </td>
                <td className="px-4 py-3">Fever</td>
                <td className="px-4 py-3 text-blue-600 whitespace-nowrap">
                  📍 Room 101
                </td>
                <td className="px-4 py-3">
                  <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs font-medium">
                    Completed
                  </span>
                </td>
                <td className="px-4 py-3 max-w-45 truncate">
                  Patient has a high fever
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <button
                      className="text-blue-600 text-xl cursor-pointer hover:scale-110 transition"
                      onClick={() => setOpenModal(true)}
                    >
                      <CiEdit />
                    </button>
                    <button className="text-red-500 text-xl cursor-pointer hover:scale-110 transition">
                      <MdDeleteForever />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <EditUp openModal={openModal} setOpenModal={setOpenModal} />
    </>
  );
};

export default UpAppointment;
