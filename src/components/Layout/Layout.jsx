import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const Layout = ({ open, setOpen, mobileOpen, setMobileOpen }) => {
  return (
    <div className="flex flex-col min-h-screen bg-blue-50">
      <Navbar
        open={open}
        setOpen={setOpen}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <div className="flex flex-1">
        <main
          className={`
        flex-1 p-5 transition-all duration-300
        ${open ? "xl:ml-64" : "xl:ml-20"} min-w-0
      `}
        >
          <div className="w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
