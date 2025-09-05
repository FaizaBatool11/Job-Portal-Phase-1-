import { IoSearchOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
function Hero(){
    return(
        <>
        <section className="pt-32 pb-16 bg-gradient-to-r from-blue-700 to-purple-600 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Your Dream Job</h1>
        <p className="text-lg md:text-xl mb-10">Find opportunities that match your skills and aspirations</p>

        {/* Search Box */}
        <div className="w-full px-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-4 bg-white/10 px-8 py-4 rounded-lg backdrop-blur-md">
            <div className="relative w-full sm:flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <IoSearchOutline className="text-xl text-white" />
            </span>
            <input
            type="text"
            placeholder="Job title, keywords, or company"
            className="w-full bg-white/20 text-white placeholder-white pl-10 pr-4 py-2 rounded-md outline-none"/>
            </div>
            <div className="relative w-full sm:flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><IoLocationOutline /></span>
            <input
              type="text"
              placeholder="Location"
              className="w-full bg-white/20 text-white placeholder-white pl-10 pr-4 py-2 rounded-md outline-none"/>
            </div>
            {/* Dropdown */}
            <select className="w-full sm:w-auto bg-white/20 text-white px-4 py-2 rounded-md outline-none">
            <option className="text-black bg-white">Job Type</option>
            <option className="text-black bg-white">Full-time</option>
            <option className="text-black bg-white">Part-time</option>
            <option className="text-black bg-white">Contract</option>
            </select>
            
            <button className="w-full sm:w-auto text-purple-700 font-semibold px-6 py-2 rounded-md bg-white/20 border border-white">
            Search Jobs 
            </button>

          </div>

          {/* Tags */}
          <div className="mt-6 text-sm flex flex-wrap justify-center gap-4">
            <span className="text-white/80">Popular:</span>
            <span className="bg-white/20 text-white px-3 py-1 rounded-full">Remote</span>
            <span className="bg-white/20 text-white px-3 py-1 rounded-full">Developer</span>
            <span className="bg-white/20 text-white px-3 py-1 rounded-full">Design</span>
            <span className="bg-white/20 text-white px-3 py-1 rounded-full">Marketing</span>
          </div>
        </div>
      </section>
        </>
    );
}
export default Hero;