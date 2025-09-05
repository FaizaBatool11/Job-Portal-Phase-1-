import { RxPerson } from "react-icons/rx";
import { MdOutlineMail } from "react-icons/md";
import { LuPhone } from "react-icons/lu";
import { CgLock } from "react-icons/cg";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { useEffect, useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { LuLinkedin } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";
import { VscGithubAlt } from "react-icons/vsc";
import Footer from "../Components/shared/Footer.jsx";
import { useNavigate } from "react-router-dom";
import Login from "./Login.jsx";
import axios from "axios";

function Signup() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  const navigate = useNavigate(); //redirect to login page
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phonenum: "",
    password: "",
    confirmpassword: "",
    jobtitle: "",
    experience: "",
    location: "",
    skills: "",
    resume: "",
  });

const handleCreateAccount = async () => {
  const dataToSend = { ...formData };

  try {
    const response = await axios.post('http://localhost:3001/auth/signup', dataToSend);
    console.log('Account created:', response.data);
    navigate('/Login');
  } catch (error) {
    console.error('Signup error:', error.response?.data || error.message);
  }
};

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-10 pt-20">
    <div className="max-w-lg mx-auto p-8 border rounded shadow-lg bg-white mb-12">
      <div className="mb-8 text-center">
        <h3 className="text-3xl font-bold text-gray-800">Create Your Account</h3>
       <p className="text-sm text-gray-600 mt-2">
       {step === 1 ? "Basic information to get started" : "Professional details to enhance your profile"}
       </p>

        <div className="flex items-center justify-center mt-6">
        {/* Step 1 */}
        <div className={`w-8 h-8 flex items-center justify-center rounded-full font-semibold border-2 ${
        step === 1 ? "bg-blue-700 text-white border-blue-700"  // Active step style
        : "bg-gray-100 text-gray-600 border-gray-400"}`}>
        1</div>

        {/* Line between steps */}
        <div className={`w-10 h-0.5 ${step === 2 ? "bg-blue-700" // Highlight the line if on step 2 (completed step 1)
          : "bg-gray-300"}`} />

        {/* Step 2 */}
        <div className={`w-8 h-8 flex items-center justify-center rounded-full font-semibold border-2 ${
        step === 2 ? "bg-blue-700 text-white border-blue-700"  // Active step style
        : "bg-gray-100 text-gray-600 border-gray-400"}`}>
        2</div>
      </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          {/* First & Last Name */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-left text-gray-700 text-sm font-medium mb-1">First Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><RxPerson className="text-xl" /></span>
                <input type="text" placeholder="Enter your first name" 
                value={formData.firstname} onChange={(e) => setFormData({...formData, firstname: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border rounded-lg" />
              </div>
            </div>
            <div className="w-1/2">
              <label className="block text-left text-gray-700 text-sm font-medium mb-1">Last Name</label>
              <input type="text" placeholder="Enter your last name" 
              value={formData.lastname} onChange={(e) => setFormData({...formData, lastname: e.target.value})}
              className="w-full px-4 py-3 border rounded-lg" />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-left text-gray-700 text-sm font-medium mb-1">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><MdOutlineMail className="text-xl" /></span>
              <input type="text" placeholder="Enter your email address" 
              value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full pl-10 pr-4 py-3 border rounded-lg" />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-left text-gray-700 text-sm font-medium mb-1">Phone Number</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><LuPhone className="text-xl" /></span>
              <input type="text" placeholder="Enter your phone number" 
              value={formData.phonenum} onChange={(e) => setFormData({...formData, phonenum: e.target.value})}
              className="w-full pl-10 pr-4 py-3 border rounded-lg" />
            </div>
          </div>

          {/* Password */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-left text-gray-700 text-sm font-medium mb-1">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><CgLock className="text-xl" /></span>
                <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter your password" 
                value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full pl-10 pr-10 py-3 border rounded-lg" />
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
                value={formData.confirmpassword} onChange={(e) => setFormData({...formData, confirmpassword: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border rounded-lg" />
                <span onClick={() => setShowPassword(!showPassword)} 
                className="absolute inset-y-0 right-3 flex items-center text-gray-400 cursor-pointer">
                <MdOutlineRemoveRedEye className="text-xl" />
                </span>
              </div>
            </div>
          </div>
          <button onClick={nextStep} className="w-full mt-4 p-3 border rounded-lg text-white bg-gradient-to-r from-blue-700 to-purple-700">
            Continue
          </button>
          <div className="flex items-center gap-4 my-6">
            <div className="flex-grow h-px bg-gray-300" />
               <p className="text-gray-600 font-medium whitespace-nowrap">Or register with</p>
            <div className="flex-grow h-px bg-gray-300" />
          </div>
           <div className="flex items-start gap-7">
           <div>
             <button className="w-52 p-3 border border-gray-300 rounded-lg text-gray-600 font-semibold flex items-center justify-center 
             gap-2">
             <span><FaGoogle className="text-xl text-gray-700"/></span>Google</button>
           </div>
           <div>
             <button className="w-52 p-3 border border-gray-300 rounded-lg text-gray-600 font-semibold flex items-center justify-center
              gap-2"> 
             <span><LuLinkedin  className="text-xl text-gray-700"/></span>Linkedin</button> 
           </div>
         </div>
         <div className="text-center mt-16">
            <p className="text-md text-gray-600">
            Already have an account?{' '}
            <button type="submit" onClick={() => navigate('/Login')} className="text-purple-500 font-semibold">Signin</button>
            </p>
         </div>
        </div>
      )}

  {step === 2 && (
  <div className="space-y-4">
    {/* Current Job Title & Experience Level */}
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <label className="block text-left text-gray-700 text-sm font-medium mb-1">
          Current Job Title
        </label>
        <input
          type="text"
          placeholder="Frontend Developer"
          value={formData.jobtitle} onChange={(e) => setFormData({...formData, jobtitle: e.target.value})}
          className="w-full px-4 py-3 border rounded-lg"
        />
      </div>
      <div className="flex-1">
        <label className="block text-left text-gray-700 text-sm font-medium mb-1">
          Experience Level
        </label>
        <select value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} 
        className="w-full px-4 py-3 border rounded-lg bg-white">
          <option value="">Select experience</option>
          <option value="intern">Intern</option>
          <option value="junior">Junior</option>
          <option value="mid">Mid-Level</option>
          <option value="senior">Senior</option>
          <option value="lead">Lead</option>
        </select>
      </div>
    </div>

    {/* Location */}
    <div>
    <label className="block text-left text-gray-700 text-sm font-medium mb-1">Location</label>
    <div className="relative">
    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
      <IoLocationOutline className="text-xl text-gray-400"/>
    </span>
    <input
      type="text"
      placeholder="New York, NY"
      value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} 
      className="w-full pl-10 pr-4 py-3 border rounded-lg"
    />
    </div>
  </div>

    {/* Key Skills */}
    <div>
      <label className="block text-left text-gray-700 text-sm font-medium mb-1">
        Key Skills
      </label>
      <textarea
        rows="2"
        placeholder="React, JavaScript, TypeScript, Node.js..."
        value={formData.skills} onChange={(e) => setFormData({ ...formData, skills: e.target.value })} 
        className="w-full px-4 py-3 border rounded-lg"
      />
    </div>

    {/* Resume Upload */}
    <div>
      <label className="block text-left text-gray-700 text-sm font-medium mb-1">Resume/CV (Optional)</label>
      <div className="w-full border-2 border-dashed border-gray-300 rounded-lg px-4 py-6 text-center text-gray-500">
        {/* <span>Upload Resume (PDF, DOC, DOCX)</span> */}
        <input 
        type="text"
        placeholder="Upload Resume (PDF, DOC, DOCX)"
        value={formData.resume} onChange={(e) => setFormData({ ...formData, resume: e.target.value })} />
      </div>
    </div>

    {/* LinkedIn & GitHub Profile */}
    <div className="flex flex-col sm:flex-row gap-4">
    {/* LinkedIn Profile */}
    <div className="flex-1">
    <label className="block text-left text-gray-700 text-sm font-medium mb-1">
      LinkedIn Profile
    </label>
    <div className="relative">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3">
        <LuLinkedin className="text-xl text-gray-400"/>
      </span>
      <input
        type="url"
        placeholder="https://linkedin.com/in/..."
        className="w-full pl-10 pr-4 py-3 border rounded-lg"
      />
     </div>
    </div>

    {/* GitHub Profile */}
    <div className="flex-1">
    <label className="block text-left text-gray-700 text-sm font-medium mb-1">
      GitHub Profile
    </label>
    <div className="relative">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3">
        <VscGithubAlt className="text-xl text-gray-400"/>
      </span>
      <input
        type="url"
        placeholder="https://github.com/..."
        className="w-full pl-10 pr-4 py-3 border rounded-lg"
      />
      </div>
    </div>
  </div>

    {/* Portfolio Website */}
    <div>
      <label className="block text-left text-gray-700 text-sm font-medium mb-1">Portfolio Website</label>
      <input
        type="url"
        placeholder="https://yourportfolio.com"
        className="w-full px-4 py-3 border rounded-lg"
      />
    </div>

    {/* Professional Bio */}
    <div>
      <label className="block text-left text-gray-700 text-sm font-medium mb-1">Professional Bio</label>
      <textarea
        rows="4"
        placeholder="Tell us about yourself, your experience, and what you're looking for..."
        className="w-full px-4 py-3 border rounded-lg"
      />
    </div>
    
  <div className="space-y-6">
  {/* Job Preferences */}
  <div className="p-6 bg-gray-50 border border-gray-200 rounded-xl shadow-sm">
    <h2 className="text-lg font-semibold text-left text-gray-800 mb-4">Job Preferences (Optional)</h2>

    {/* Dropdowns */}
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <label className="block mb-1 text-sm text-left text-gray-700 font-medium">Preferred Job Type</label>
        <select className="w-full px-4 py-3 border rounded-lg bg-white">
          <option>Select job type</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
          <option>Contract</option>
        </select>
      </div>
      <div className="flex-1">
        <label className="block mb-1 text-sm text-left text-gray-700 font-medium">Expected Salary Range</label>
        <select className="w-full px-4 py-3 border rounded-lg bg-white">
          <option>Select salary range</option>
          <option>30k - 50k</option>
          <option>50k - 70k</option>
          <option>70k - 100k</option>
          <option>100k+</option>
        </select>
      </div>
    </div>

    {/* Remote Checkbox */}
    <div className="flex items-center mt-4">
      <input
        type="checkbox"
        id="remote"
        className="h-4 w-4 text-indigo-600 border-gray-300 rounded"/>
      <label htmlFor="remote" className="ml-2 text-sm text-gray-700">Open to remote work opportunities</label>
    </div>
  </div>

  {/* Terms and Email Preferences */}
  <div className="p-6 bg-indigo-50 border border-indigo-200 rounded-xl space-y-4">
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
        I want to receive job alerts and career updates via email
      </label>
    </div>
  </div>
</div>

{/* Navigation Buttons */}
<div className="flex flex-col sm:flex-row justify-between gap-4 pt-4">
  <button
    onClick={prevStep}
    className="w-full sm:w-auto px-6 py-3 border-2 rounded-lg text-gray-700 border-gray-300">
    Previous
  </button>
  <button
    type="submit"
    onClick={handleCreateAccount}
    className="w-full sm:min-w-[200px] px-6 py-3 rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600">
    Create Account
  </button>
  </div>
  <div className="text-center mt-20 text-sm">
    <p className="text-md text-gray-600">
    Don't have an account?{' '}
    <span className="text-blue-700 font-semibold">Sign up</span>
    </p>
  </div>
  </div>
 )}
  </div>
<Footer />
</div>
  );
}
export default Signup;
