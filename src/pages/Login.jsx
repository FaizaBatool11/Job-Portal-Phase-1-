import { MdOutlineMail } from "react-icons/md";
import { CgLock } from "react-icons/cg";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { LuLinkedin } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import Signup from "./Signup";
function Login(){
const navigate = useNavigate();
const [showPassword, setShowPassword] = useState(false);
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');

const handleLogin = async (e) => {
  try {
    const response = await fetch('http://localhost:3001/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      alert('Login Successfully');
    } else {
      setError(data.message || 'Login failed');
    }
  } catch (err) {
    setError('Server error. Please try again later.');
  }
};
return(
    <>
    <div className="bg-gradient-to-r from-blue-50 to-blue-10 pt-20">
    <div className="max-w-lg mx-auto p-8 border rounded shadow-lg bg-white">
      <div className="pt-6 text-center">
        <h3 className="text-2xl font-bold text-gray-800">Welcome Back!</h3>
        <p className="text-sm text-gray-600 mt-2">Sign in to continue your job search</p>
        
        {/* Email */}
        <div>
        <label className="block text-left text-gray-700 text-sm font-medium mb-1 mt-8">Email Address</label>
            <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><MdOutlineMail className="text-xl" /></span>
            <input type="text" placeholder="Enter your email address" 
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border rounded-lg" />
            </div>
        </div>

        {/* Password */}
        <div className="w-full">
            <label className="block text-left text-gray-700 text-sm font-medium mb-1 mt-6">Password</label>
            <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-gray-400"><CgLock className="text-xl" /></span>
                <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter your password" 
                value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border rounded-lg" />
                <span onClick={() => setShowPassword(!showPassword)} 
                className="absolute inset-y-0 right-3 flex items-center text-gray-400 cursor-pointer">
                <MdOutlineRemoveRedEye className="text-xl" />
                </span>
            </div>
      </div>
    
     {/* Remember Me & Forgot Password */}
      <div className="flex justify-between items-center mt-4 mb-6">
        <label className="flex items-center text-gray-700 text-md">
          <input type="checkbox" className="mr-2" />Remember me</label>
        <a href="#" className="text-purple-500 font-semibold text-md">Forgot password?</a>
      </div>

     {/* Sign In Button */}
      <button className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold" 
      onClick={handleLogin}>
      Sign In</button>

      <div className="flex items-center gap-4 my-6">
        <div className="flex-grow h-px bg-gray-300" />
            <p className="text-gray-600 text-sm whitespace-nowrap">Or continue with</p>
            <div className="flex-grow h-px bg-gray-300" /></div>
            <div className="flex items-start gap-7">
        <div>
            <button className="w-52 p-3 border border-gray-300 rounded-lg text-gray-600 font-semibold text-sm flex items-center
             justify-center gap-2">
            <span><FaGoogle className="text-xl text-gray-700"/></span>Google</button>
        </div>
        <div>
            <button className="w-52 p-3 border border-gray-300 rounded-lg text-gray-600 font-semibold text-sm flex items-center 
            justify-center gap-2"> 
            <span><LuLinkedin  className="text-xl text-gray-700"/></span>Linkedin</button> 
        </div>
        </div>
        <div className="text-center mt-6">
            <p className="text-md text-gray-600">
            Don't have an account?{' '}
            <button 
            type="submit" 
            onClick={() => navigate('/Signup')}
            className="text-purple-500 font-semibold">Sign up</button>
            </p>
        </div>
    </div>
    </div>
    </div>
    </>
);
}
export default Login;