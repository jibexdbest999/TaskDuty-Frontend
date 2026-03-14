import React, { useState, useRef, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import TaskDutyLogo from "../assets/TaskDutyLogo.png";
import TaskDutyProfile from "../assets/TaskDutyProfile.jpg";

export default function NavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };
  
  return (
    <div className="bg-[#F3F4F6] border-b-4 border-b-[#E5E7EB] rounded-b-md py-2 md:px-13 px-3 flex justify-between items-center">
      <div>
        <NavLink to="/">
          <img className="w-25 md:w-35" src={TaskDutyLogo} alt="" />
        </NavLink>
      </div>

      <div className="flex gap-3 sm:gap-5 md:gap-7 items-center ">
        {token && location.pathname !== "/newtask" && (
          <NavLink
            className="text-[#292929] text-[12px] sm:text-[14px]  md:text-[16px] font-medium"
            to="/newtask"
          >
            New Task
          </NavLink>
        )}

        {token && location.pathname !== "/mytask" && (
          <NavLink
            className="text-[#292929] text-[12px] sm:text-[14px]  md:text-[16px] font-medium"
            to="/mytask"
          >
            All Tasks
          </NavLink>
        )}

        {token && (
          <div ref={dropdownRef} className="relative flex flex-col items-center">
            <button
              onClick={() => setOpenDropdown(!openDropdown)}
              className="border-2 rounded-full"
            >
              <img
                className="w-5 h-5 rounded-full"
                src={TaskDutyProfile}
                alt="profile"
              />
            </button>

            <p className="text-[11px] sm:text-[14px]  md:text-[16px] text-[#46146e] font-bold">Hi, {user?.username}</p>

            {openDropdown && (
              <div className="absolute top-12 right-[-11px] border-2 border-[#974FD0] hover:bg-[#974FD0] rounded-md shadow-md w-22">
                <button
                  onClick={handleLogout}
                  className="w-full px-2 pt-1 pb-2 text-[14px] text-[#974FD0] hover:text-white bg-white hover:bg-[#974FD0] rounded-md font-medium"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}

        {!token && (
          <>
            <NavLink
              to="/login"
              className="border-2 border-[#974FD0] hover:bg-[#974FD0] hover:text-white rounded-md text-[#974FD0] text-[12px] md:text-[16px] font-bold hover:font-medium px-2 pb-0.5"
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              className="border-2 bg-[#974FD0] hover:bg-[#F3F4F6] hover:border-2 hover:border-[#974FD0] rounded-md text-white hover:text-[#974FD0] text-[12px] md:text-[16px] font-medium px-2 pb-1 hover:pb-0.5"
            >
              Sign up
            </NavLink>
          </>
        )}
      </div>
    </div>
  );
}
