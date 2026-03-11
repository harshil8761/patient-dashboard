import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import patient from "../../assets/patient.jpg";
import { useSelector } from "react-redux";

const SideBar = ({ open, mobileOpen, menu, title }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const { user } = useSelector(((state) => state.auth));

  return (
    <aside
      className={`bg-white shadow-lg p-5 fixed  top-14 left-0 overflow-y-auto h-screen ${mobileOpen ? "translate-x-0 " : "-translate-x-full"}  ${open ? "w-65" : "w-20"}  transition-all duration-500 ease xl:translate-x-0 z-10 `}
    >
      {open && (
        <div className="flex flex-col items-center gap-1 mb-5 ">
          <img
            src={patient}
            className="w-18.75 shadow-2xl rounded-2xl"
            alt=""
          />
          <h2 className="font-semibold">{user?.name  || "Vishal"}</h2>
          <span className=" uppercase text-sm"> {title} </span>
        </div>
      )}
      <nav className="space-y-3">
        {menu.map((item, i) => {
          const Icon = item.icon;

          //  Dropdown item
          if (item.children) {
            return (
              <div key={i}>
                <div
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex items-center justify-between w-full gap-2 p-2 rounded hover:bg-gray-100 text-gray-700"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon size={25} />
                    <span
                      className={`${open ? "opacity-100" : "opacity-0 w-0"} transition-all  ease`}
                    >
                      {item.name}
                    </span>
                  </div>

                  {open && (
                    <FaChevronDown
                      className={`transition-transform ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>

                {/* Dropdown children */}
                {openIndex === i && open && (
                  <div className="ml-6 mt-1 space-y-1">
                    {item.children.map((sub, j) => (
                      <Link
                        key={j}
                        to={sub.path}
                        className="block p-2 text-sm rounded text-gray-700 hover:bg-gray-100"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          // Normal link
          return (
            <Link
              to={item.path}
              key={i}
              className="flex items-center gap-2.5 p-2 rounded hover:bg-gray-100 text-gray-700"
            >
              <Icon size={25} className="shrink-0" />
              <span
                className={`${open ? "opacity-100" : "opacity-0 w-0"} transition-all  ease`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default SideBar;
