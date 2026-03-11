import React from "react";
import { FaEye } from "react-icons/fa";
import { MdCloudDownload } from "react-icons/md";

const Billing = () => {
  return (
    <>
      <div class="bg-white rounded-2xl shadow p-6 overflow-x-auto">
        <h2 class="text-lg font-semibold mb-4">Billing</h2>

        <table class="min-w-full text-sm">
          <thead class="text-gray-600 border-b border-b-gray-300">
            <tr>
              <th class="text-left py-3 px-4">Invoice No</th>
              <th class="text-left py-3 px-4">Doctor Name</th>
              <th class="text-left py-3 px-4">Date</th>
              <th class="text-left py-3 px-4">Amount</th>
              <th class="text-left py-3 px-4">Tax</th>
              <th class="text-left py-3 px-4">Discount</th>
              <th class="text-left py-3 px-4">Total</th>
              <th class="text-left py-3 px-4">Actions</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-gray-200">
            <tr class="hover:bg-gray-50">
              <td class="px-4 py-3">#A348</td>
              <td class="px-4 py-3 text-blue-600">Dr. Jacob Ryan</td>
              <td class="px-4 py-3">04/03/2016</td>
              <td class="px-4 py-3">$40</td>
              <td class="px-4 py-3">10%</td>
              <td class="px-4 py-3">$5</td>
              <td class="px-4 py-3 font-semibold">$39</td>
              <td class="px-4 py-3 flex gap-4 text-lg">
                <span class="text-purple-600 text-2xl cursor-pointer">
                  <MdCloudDownload />
                </span>
                <span class="text-green-600 text-2xl cursor-pointer">
                  <FaEye />
                </span>
              </td>
            </tr>
            <tr class="hover:bg-gray-50">
              <td class="px-4 py-3">#A348</td>
              <td class="px-4 py-3 text-blue-600">Dr. Jacob Ryan</td>
              <td class="px-4 py-3">04/03/2016</td>
              <td class="px-4 py-3">$40</td>
              <td class="px-4 py-3">10%</td>
              <td class="px-4 py-3">$5</td>
              <td class="px-4 py-3 font-semibold">$39</td>
              <td class="px-4 py-3 flex gap-4 text-lg">
                <span class="text-purple-600 text-2xl cursor-pointer">
                  <MdCloudDownload />
                </span>
                <span class="text-green-600 text-2xl cursor-pointer">
                  <FaEye />
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Billing;
