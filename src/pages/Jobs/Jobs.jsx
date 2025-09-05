import { CiStar } from "react-icons/ci";
import { Link } from "react-router-dom";
import Footer from "../../Components/shared/Footer";
import { useContext } from "react";
import { jobsContext } from "../../jobsContext";
function Jobs(){
const {Jobsdata} = useContext(jobsContext);
return(
    <>
    <div>
    <section className="bg-gray-50 py-16">
    <div className="max-w-7xl mx-auto px-4 pt-10">
    <div className="flex justify-between items-center mb-6">
    <h2 className="text-2xl font-semibold">5 Jobs Available</h2>
    <div className="flex gap-3">
    <button className="border-2 px-4 py-1 rounded-lg text-sm text-gray-600 hover:text-purple-600 shadow-sm">Filters</button>
    <button className="border-2 px-4 py-1 rounded-lg text-sm text-gray-600 hover:text-purple-600 shadow-sm">Most Recent</button>
    </div>
    </div>

    {/* Job Cards */}
    {Jobsdata.map((job, index) => (
      <div
        key={index}
        className={`bg-white rounded-lg p-6 mb-6 shadow border-l-4 ${
          job.featured ? "border-purple-600" : "border-transparent"
        }`}
      >
        <div className="flex justify-between items-start">
          {/* Left Side */}
          <div className="flex items-start space-x-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
              alt="Company Logo"
              className="w-14 h-14"
            />
            <div>
              {/* <button type="submit" className="text-lg font-semibold">{job.title}</button> */}
              <Link to={`/Jobs/${job._id}`} className="text-lg font-semibold">{job.title}</Link>
              <p className="text-sm text-gray-600 flex items-center space-x-1">
                <span>{job.company}</span>
                <span className="text-gray-400 text-bold text-4xl pb-2"> · </span>
                <span className="text-yellow-400 text-bold text-xl"><CiStar /></span>
                <span>{job.rating}</span>
              </p>
              <div className="flex flex-wrap gap-2 text-sm mt-2">
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">{job.location}</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">{job.type}</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">2 days ago</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-blue-600 font-semibold">$90,000 - 120,000</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {job.skills.map((skill, id) => (
                  <span
                    key={id}
                    className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full" >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="text-right space-y-2">
            <p className="text-indigo-600 font-bold">{job.salary}</p>
            <button className="border px-4 py-1 rounded-lg text-sm text-gray-500 hover:text-indigo-600">
              Save Job
            </button>
            <div>
              <Link to={`/apply/${job._id}`}>
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 text-sm">
                Apply Now
              </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    ))}
    
    {/* View All Button */}
    <div className="text-center mt-10">
      <button className="text-purple-600 border border-gray-300 hover:bg-gradient-to-r from-blue-500 to-purple-600 
      hover:text-white px-6 py-2 rounded-lg transition">
        View All Jobs
      </button>
    </div>
    </div>
    </section>
    <Footer />
    </div>
    </>
);
}
export default Jobs;