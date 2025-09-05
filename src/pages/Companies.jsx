import { MdOutlineMail } from "react-icons/md";
import { CgLock } from "react-icons/cg";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { useState } from "react";
import Footer from "../Components/shared/Footer";
function Companies(){
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
return(
    <>
    <div className="bg-gradient-to-r from-blue-50 to-blue-10">
    <div className="pt-20">
    <div className="pt-8 text-center">
        <h3 className="text-3xl font-bold text-gray-800">Register Your Company</h3>
        <p className="text-md text-gray-600 mt-2">Start hiring top talent today</p>
    </div>
    
    <div className="max-w-lg mx-auto mt-8 p-8 border rounded-lg bg-white shadow-lg mb-14">
    <div className="space-y-4">
      <h2 className="text-left text-gray-900 font-semibold text-lg">Company Information</h2>
          <div>
            <label className="max-w-full block text-left text-gray-700 text-sm font-medium mb-1">
              Company Name
            </label>
            <input
              type="text"
              placeholder="Enter your company name"
              className="w-full px-4 py-3 border rounded-lg border-gray-300"
            />
          </div>
          <div>
        <label className="block text-left text-gray-700 text-sm font-medium mb-1">Company Email</label>
            <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><MdOutlineMail className="text-xl" /></span>
            <input type="text" 
            placeholder="company@example.com" 
            className="w-full pl-10 pr-4 py-3 border rounded-lg border-gray-300" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div>
            <label className="block text-left text-gray-700 text-sm font-medium mb-1">
              Industry
            </label>
            <input
              type="text"
              placeholder="Select industry"
              className="w-full px-4 py-3 border rounded-lg text-gray-700 placeholder-gray-900 border-gray-300"
            />
          </div>
          <div>
           <label className="block text-left text-gray-700 text-sm font-medium mb-1">Company Size</label>
            <input type="text" 
            placeholder="Select size" 
            className="w-full px-4 py-3 border rounded-lg text-gray-700 placeholder-gray-900 border-gray-300" />
            </div>
          </div>
          <div>
            <label className="block text-left text-gray-700 text-sm font-medium mb-1">Website (Optional)</label>
            <input type="text" 
            placeholder="https://yourcompany.com" 
            className="w-full px-4 py-3 border rounded-lg border-gray-300 mb-2" />
          </div>
          <div className="w-full h-px bg-gray-300"></div>
          <h2 className="text-left text-gray-900 font-semibold text-lg">Contact Person</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
            <label className="block text-left text-gray-700 text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Your full name"
              className="w-full px-4 py-3 border rounded-lg border-gray-300"
            />
          </div>
          <div>
           <label className="block text-left text-gray-700 text-sm font-medium mb-1">Job Title</label>
            <input type="text" 
            placeholder="HR Manager, CEO, etc" 
            className="w-full px-4 py-3 border rounded-lg border-gray-300" />
            </div>
          </div>
          <div>
            <label className="max-w-full block text-left text-gray-700 text-sm font-medium mb-1">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="+1 (555) 123-4567"
              className="w-full px-4 py-3 border rounded-lg border-gray-300"
            />
          </div>
          <h2 className="text-left text-gray-900 font-semibold text-lg">Account Setup</h2>
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-left text-gray-700 text-sm font-medium mb-1">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><CgLock className="text-xl" /></span>
                  <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter your password" 
                  className="w-full pl-10 pr-10 py-3 border rounded-lg border-gray-300" />
                  <span onClick={() => setShowPassword(!showPassword)} 
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 cursor-pointer">
                  <MdOutlineRemoveRedEye className="text-xl" />
                  </span>
                </div>
              </div>
              <div className="w-1/2">
                <label className="block text-left text-gray-700 text-sm font-medium mb-1">Confirm Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><CgLock className="text-xl" /></span>
                    <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Confirm password" 
                    className="w-full pl-10 pr-4 py-3 border rounded-lg border-gray-300" />
                    <span onClick={() => setShowPassword(!showPassword)} 
                    className="absolute inset-y-0 right-3 flex items-center text-gray-400 cursor-pointer">
                    <MdOutlineRemoveRedEye className="text-xl" />
                    </span>
                    </div>
                </div>
            </div>
            <div className="w-full h-px bg-gray-300"></div>
            <h2 className="text-left text-gray-900 font-semibold text-lg">Additional Informational (Optional)</h2>
            <div>
            <label className="block text-left text-gray-700 text-sm font-medium mb-1">Company Logo</label>
            <input
             type="text"
             placeholder="Upload Logo (PDF, DOC, DOCX)"
             className="w-full border-2 border-dashed border-gray-300 rounded-lg px-4 py-2 text-center text-gray-500 bg-gray-100"
             />
         </div>
         <div>
           <label className="block text-left text-gray-700 text-sm font-medium mb-1">Company Description</label>
           <textarea
           rows="4"
           placeholder="Brief description of your company and what you do..."
           className="w-full px-4 py-3 border rounded-lg border-gray-300 mb-2"/>
        </div>
        <div className="w-full h-px bg-gray-300"></div>
    <div className="p-6 bg-indigo-50 border rounded-xl space-y-4">
    <div className="flex items-start">
      <input
        type="checkbox"
        id="terms"
        className="h-4 w-4 mt-1 text-indigo-600 border-gray-300 rounded"/>
      <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
        I agree to the <a href="#" className="text-indigo-600 font-semibold">Terms of Service</a> and <a href="#" 
        className="text-indigo-600 font-semibold">Privacy Policy</a><span className="text-red-500">*</span>
      </label>
    </div>
    <div className="flex items-start">
      <input
        type="checkbox"
        id="alerts"
        className="h-4 w-4 mt-1 text-indigo-600 border-gray-300 rounded"
        defaultChecked/>
      <label htmlFor="alerts" className="ml-2 text-sm text-gray-700">
        Send me hiring tips and platform updates via email
      </label>
    </div>
    </div>
    <div>
      <button
      type="submit"
      className="w-full sm:min-w-[200px] px-6 py-3 rounded-lg text-white bg-blue-700 mt-6">
      Register Company</button>
    </div>
      <div className="text-center mt-6">
        <p className="text-sm text-gray-600">
        Already have an account?{' '}
        <button 
        type="submit" 
        className="text-blue-600 font-semibold">Sign in</button>
        </p>
      </div>
    </div>
    </div>
    </div>
    <Footer />
    </div>
    </>
);
}
export default Companies;