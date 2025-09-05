import { Link } from "react-router-dom";
import React from "react";
import { IoPersonSharp } from "react-icons/io5";
function Header(){
return(
    <>
    <header className="bg-white shadow-md py-4 fixed top-0 w-full z-50">
        <nav className="w-full flex justify-between items-center px-4">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-700 to-purple-600 bg-clip-text text-transparent 
          flex items-center space-x-2">
            {/* <span className="text-2xl"><IoPersonSharp /></span> */}
            <IoPersonSharp className="text-2xl text-blue-700"/>
            <span>ProHire</span>
          </div>

          <ul className="flex items-center space-x-8 m-0 p-0">
            <li className="text-gray-700 font-medium hover:text-purple-600 transition">
              <Link to="/Jobs">Jobs</Link>
            </li>
            <li className="text-gray-700 font-medium hover:text-purple-600 transition">
              <Link to="/Companies">Companies</Link>
            </li>
            <li className="text-gray-700 font-medium hover:text-purple-600 transition">
              <Link to="/ForEmployers">For Employers</Link>
            </li>
            <li className="text-gray-700 font-medium hover:text-purple-600 transition">
              <Link to="/Login">Login</Link>
            </li>
            <li>
              <Link
                to="/Signup"
                className="text-white font-medium px-5 py-2 rounded-full bg-gradient-to-r from-purple-700 to-blue-500">
                Sign Up
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
);
}
export default Header;