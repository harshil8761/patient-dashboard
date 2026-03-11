import React from "react";
import logo from "../../assets/welcome.png";
import Card from "../../components/Common/Card";

const DashBoard = () => {
  return (
    <div className="max-w-8xl">
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-5">
        <div class="lg:col-span-4 sm:col-span-3 bg-white rounded-2xl p-6 shadow flex  flex-col md:flex-row items-center gap-6">
          <img src={logo} class="w-30 xl:w-80" />
          <div>
            <p class="text-gray-500">Welcome back</p>
            <h2 class="text-2xl font-bold text-blue-600">Cara Stevens!</h2>
            <p class="text-gray-500 mt-2 max-w-xl text-sm">
              We would like to take this opportunity to welcome you to our
              practice and thank you for choosing our physicians.
            </p>
          </div>
        </div>
        <Card
          title="Blood Pressure"
          value="110/70"
          className="lg:row-start-2"
        />
        <Card title="Heart Rate" value="650" className="lg:row-start-2" />
        <Card title="Glucose Level" value="88-75" className="lg:row-start-3" />
        <Card title="Blood Count" value="9,456/mL" className="lg:row-start-3" />

        <Card
          title="Resting Heart Rate"
          className="lg:col-span-2  lg:row-span-2 lg:col-start-3 lg:row-start-2"
        >
          <div className="h-48 bg-gray-100  rounded-lg flex items-center justify-center text-gray-400">
            Chart Here
          </div>
        </Card>
        {/* <div class="bg-white p-4 rounded-xl shadow lg:col-start-2 lg:row-start-3">
          <p class="text-gray-500 text-sm">Blood Count</p>
          <h3 class="text-xl font-bold text-green-600 mt-1">9,456/mL</h3>
        </div> */}
        {/* <div class="bg-white rounded-xl p-5 shadow lg:col-span-2 lg:row-span-2 lg:col-start-3 lg:row-start-2">
          <h3 class="font-semibold mb-4">Resting Heart Rate</h3>
          <div class="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
            Chart Here
          </div>
        </div> */}
        <div class="bg-white rounded-xl p-5 shadow lg:col-span-2 lg:row-span-2 lg:col-start-3 lg:row-start-4">
          <h3 class="font-semibold mb-4">Performance Heart Rate</h3>
          <div class="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
            Chart Here
          </div>
        </div>
        <div class="bg-white rounded-xl p-5 shadow lg:col-span-2 lg:row-span-2 lg:col-start-1 lg:row-start-4"></div>
      </div>
    </div>
  );
};

export default DashBoard;
