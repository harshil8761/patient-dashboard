import React from "react";

const Profile = () => {
  return (
    <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-2xl shadow p-6 text-center">
        <img
          src="https://i.pravatar.cc/150"
          className="w-32 h-32 rounded-full mx-auto border-4 border-blue-200"
        />
        <h2 className="text-xl font-semibold mt-4">Cara Stevens</h2>
        <p className="text-gray-500 text-sm">Patient ID : #P1024</p>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-400">Gender</span>
            <span>Female</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-400">Age</span>
            <span>28</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-400">Blood Group</span>
            <span className="text-red-500 font-semibold">O+</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Height</span>
            <span>170 cm</span>
          </div>
        </div>
        <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
          Edit Profile
        </button>
      </div>
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="font-semibold mb-4 text-lg">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Full Name</p>
              <p className="font-medium">Cara Stevens</p>
            </div>
            <div>
              <p className="text-gray-400">Email</p>
              <p className="font-medium">cara@email.com</p>
            </div>
            <div>
              <p className="text-gray-400">Phone</p>
              <p className="font-medium">+123 676545655</p>
            </div>
            <div>
              <p className="text-gray-400">Date Of Birth</p>
              <p className="font-medium">12 June 1995</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="font-semibold mb-4 text-lg">Address</h3>
          <p className="text-gray-600 text-sm">
            123 Elm Street, Springfield, California, United States
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="font-semibold mb-4 text-lg">Emergency Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Contact Name</p>
              <p className="font-medium">John Stevens</p>
            </div>
            <div>
              <p className="text-gray-400">Phone</p>
              <p className="font-medium">+123 987654321</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
