import { Link } from "react-router-dom";
import React from "react";
function Footer(){
return(
    <footer className="bg-gray-900 text-gray-300 py-10">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
    <div>
      <h2 className="text-white font-bold text-lg mb-2">JobFinder</h2>
      <p className="text-sm text-gray-500">Connecting talent with opportunity</p>
    </div>
    <div>
      <h3 className="text-white font-semibold mb-2">For Job Seekers</h3>
      <ul className="space-y-1 text-sm">
        <li><a href="#" className="hover:underline text-gray-400">Browse Jobs</a></li>
        <li><a href="#" className="hover:underline text-gray-400">Career Resources</a></li>
      </ul>
    </div>
    <div>
      <h3 className="text-white font-semibold mb-2">For Employers</h3>
      <ul className="space-y-1 text-sm">
        <li><a href="#" className="hover:underline text-gray-400">Post a Job</a></li>
        <li><a href="#" className="hover:underline text-gray-400">Find Candidates</a></li>
      </ul>
    </div>
    <div>
      <h3 className="text-white font-semibold mb-2">Company</h3>
      <ul className="space-y-1 text-sm">
        <li><a href="#" className="hover:underline text-gray-400">About Us</a></li>
        <li><a href="#" className="hover:underline text-gray-400">Contact</a></li>
        <li><a href="#" className="hover:underline text-gray-400">Privacy Policy</a></li>
      </ul>
    </div>
  </div>
  <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm ">
    © 2025 JobFinder. All rights reserved.
  </div>
  </footer>
);
}
export default Footer;