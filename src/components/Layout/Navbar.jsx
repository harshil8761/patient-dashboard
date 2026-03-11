import React, { useState } from "react";
import logo from "../../assets/logo.png";
import { FaBars } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { logout } from '../../Store/slices/authSlice';

const Navbar = ({ open, setOpen,setMobileOpen,mobileOpen }) => {
  const [dropdown, setDropDown] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(((state) => state.auth));

  const handleLogout = () => {
    dispatch(logout());
    setDropDown(false);
    toast.success('Logged out successfully');
    navigate('/');
  }

  
  return (
    <div className="bg-white sticky shadow px-4 py-3 top-0 z-50 flex items-center gap-3">
      <div className="flex items-center gap-3">
        <FaBars className="block xl:hidden text-2xl cursor-pointer" onClick={() => setMobileOpen(!mobileOpen)} />
        <div
          className={`flex items-center gap-2 ${open ? "w-60" : "w-14"}  transition-all duration-500  ease justify-center`}
        >
          <img src={logo} alt="logo" />
          {open && <span className="text-xl">Cliniva</span>}
        </div>
      </div>
      <div className="flex flex-1 items-center  xl:justify-between justify-end">
        <FaBars
          onClick={() => setOpen(!open)}
          className="hidden xl:block text-xl cursor-pointer"
        />
        <div className="relative flex items-center gap-2" onClick={() => setDropDown(!dropdown)}>
          <span className="font-medium hidden sm:block cursor-pointer">{user?.name  || "Vishal"}</span>
        </div>
        {dropdown && (
          <div className=" absolute right-0 top-14 bg-white rounded origin-top-right overflow-hidden animate-dropdown  shadow w-45 z-50">
            <Link to="/patient/profile"  className="w-full text-left px-5 py-2 cursor-pointer hover:bg-gray-100">
              Profile
            </Link>
            <button onClick={handleLogout} className="w-full text-left px-5 py-2 cursor-pointer hover:bg-gray-100 text-red-600">
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
