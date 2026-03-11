import React from "react";
import { RxCross2 } from "react-icons/rx";
import { IoCheckmark } from "react-icons/io5";

const TodayAppointment = () => {
  return (
    <>
      <div className="max-w-8xl mx-auto bg-white rounded-2xl shadow p-4 md:p-6">
        <h2 className="text-lg font-semibold mb-4">Today's Appointments</h2>
        <div className="overflow-x-auto">
          {/* use w-max so the container grows to content and allows horizontal scrolling when gaps add width */}
          <div className="w-max space-y-3">
            <div className="flex items-center gap-12 bg-gray-50 rounded-xl p-4 shrink-0">
              <div className="flex items-center gap-3 min-w-55">
                <img
                  src="https://i.pravatar.cc/50?img=5"
                  className="w-11 h-11 rounded-full"
                />
                <div>
                  <p className="font-semibold whitespace-nowrap">
                    Dr. Cara Stevens
                  </p>
                  <p className="text-sm text-gray-500 whitespace-nowrap">
                    Radiologist
                  </p>
                </div>
              </div>

              <div className="min-w-30 text-sm">
                <p className="font-medium whitespace-nowrap">12 June '20</p>
                <p className="text-gray-500 whitespace-nowrap">09:00-10:00</p>
              </div>

              <div className="min-w-37.5">
                <p className="text-xs text-gray-500">Treatment</p>
                <p className="font-medium whitespace-nowrap">CT scans</p>
              </div>

              <div className="min-w-40">
                <p className="text-xs text-gray-500">Contact</p>
                <p className="font-medium whitespace-nowrap">+123 676545655</p>
              </div>

              <div className="min-w-25">
                <p className="text-xs text-gray-500">Status</p>
                <span className="text-green-600 font-semibold whitespace-nowrap">
                  Confirm
                </span>
              </div>

              <div className="min-w-45">
                <p className="text-xs text-gray-500">Location</p>
                <p className="font-medium whitespace-nowrap">
                  Grand Plains Clinic
                </p>
              </div>

              <div className="flex items-center gap-2 min-w-20">
                <button className="w-8 h-8 flex items-center justify-center rounded-full border border-green-500 text-green-600 hover:bg-green-50">
                  <IoCheckmark />
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-full border border-red-500 text-red-500 hover:bg-red-50">
                  <RxCross2 />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TodayAppointment;
