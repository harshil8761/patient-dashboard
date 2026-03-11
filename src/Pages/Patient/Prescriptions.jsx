import React from "react";
import { FaEye } from "react-icons/fa";
import { MdCloudDownload, MdDelete } from "react-icons/md";

const Prescriptions = () => {
  return (
    <>
      <div className="bg-white rounded-2xl shadow p-6 overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">Prescriptions</h2>

        <table className="min-w-full text-sm">
          <thead className="text-gray-600 border-b border-b-gray-300">
            <tr>
              <th className="text-left py-3 px-4">#</th>
              <th className="text-left py-3 px-4">Title</th>
              <th className="text-left py-3 px-4">Created by</th>
              <th className="text-left py-3 px-4">Date</th>
              <th className="text-left py-3 px-4">Diseases</th>
              <th className="text-left py-3 px-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-300">
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-3">#A348</td>
              <td className="px-4 py-3">Prescription 1</td>
              <td className="px-4 py-3 text-blue-600">Dr. Jacob Ryan</td>
              <td className="px-4 py-3">12/05/2016</td>
              <td className="px-4 py-3">
                <span className="border border-red-400 text-red-500 px-3 py-1 rounded-lg text-xs">
                  Fever
                </span>
              </td>
              <td className="px-4 py-3 flex gap-3 text-lg">
                <span className="text-purple-600  text-2xl  cursor-pointer">
                  <MdCloudDownload />
                </span>
                <span className="text-green-600  text-2xl cursor-pointer">
                  <FaEye />
                </span>
                <span className="text-orange-500  text-2xl cursor-pointer">
                  <MdDelete />
                </span>
              </td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-3">#A348</td>
              <td className="px-4 py-3">Prescription 1</td>
              <td className="px-4 py-3 text-blue-600">Dr. Jacob Ryan</td>
              <td className="px-4 py-3">12/05/2016</td>
              <td className="px-4 py-3">
                <span className="border border-red-400 text-red-500 px-3 py-1 rounded-lg text-xs">
                  Fever
                </span>
              </td>
              <td className="px-4 py-3 flex gap-3 text-lg">
                <span className="text-purple-600  text-2xl  cursor-pointer">
                  <MdCloudDownload />
                </span>
                <span className="text-green-600  text-2xl cursor-pointer">
                  <FaEye />
                </span>
                <span className="text-orange-500  text-2xl cursor-pointer">
                  <MdDelete />
                </span>
              </td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-3">#A348</td>
              <td className="px-4 py-3">Prescription 1</td>
              <td className="px-4 py-3 text-blue-600">Dr. Jacob Ryan</td>
              <td className="px-4 py-3">12/05/2016</td>
              <td className="px-4 py-3">
                <span className="border border-red-400 text-red-500 px-3 py-1 rounded-lg text-xs">
                  Fever
                </span>
              </td>
              <td className="px-4 py-3 flex gap-3 text-lg">
                <span className="text-purple-600  text-2xl  cursor-pointer">
                  <MdCloudDownload />
                </span>
                <span className="text-green-600  text-2xl cursor-pointer">
                  <FaEye />
                </span>
                <span className="text-orange-500  text-2xl cursor-pointer">
                  <MdDelete />
                </span>
              </td>
            </tr>

          </tbody>
        </table>
      </div>
    </>
  );
};

export default Prescriptions;
