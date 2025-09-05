import { useParams } from "react-router-dom";
import { CiStar } from "react-icons/ci";
import Footer from "../../Components/shared/Footer";
import { jobsContext } from "../../jobsContext";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Jobdetails() {
  const { id } = useParams();
  const [job, setJob] = useState({});
  // const {Jobsdata} = useContext(jobsContext);
  // const job = Jobsdata.find((j) => j._id === id); 
  useEffect(() => {
      fetch(`http://localhost:3001/getjobbyid/${id}`)
      .then(res => res.json())
      .then(response => {
       setJob(response.data);
    })
    .catch(error => console.error('Error fetching jobs:', error));
    },[]);
  
   if (!job) return <p className="p-4 text-red-500">Job not found.</p>;

  return (
    <>
    <div className="bg-gray-50 pt-24">
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-xl shadow-lg mb-16">
      {/* Title */}
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
        {job.title}</h2>
      <div className="flex items-start space-x-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
              alt="Company Logo"
              className="w-14 h-14"
            />
            <div>
              <p className="text-sm text-gray-600 flex items-center space-x-1">
                <span className="font-semibold">{job.company}</span>
                <span className="text-gray-400 text-bold text-4xl pb-2"> · </span>
                <span className="text-yellow-400 text-bold text-xl"><CiStar /></span>
                <span className="font-semibold">{job.rating}</span>
              </p>
              <div className="flex flex-wrap gap-2 text-sm mt-1">
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">{job.location}</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">{job.type}</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">2 days ago</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-blue-600 font-semibold">$90,000 - 120,000</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="text-right space-y-2">
            <Link to={`/apply/${job._id}`}>
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm">
                Apply Now
              </button>
            </Link>
          </div>

      {/* Job Description */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          Job Description
        </h3>
        <p className="text-gray-700 leading-relaxed">{job.description}</p>
      </div>

      {/* Tags */}
      {job.skills?.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            Key Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Responsibilities */}
      {job.responsibilities && (
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            Responsibilities
          </h3>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 text-left">
            {job.responsibilities
              .map((item, idx) =>
                item.trim() ? <li key={idx}>{item.trim()}</li> : null
              )}
          </ul>
        </div>
      )}

      {/* Requirements */}
      {job.requirements && (
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            Requirements
          </h3>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 text-left">
            {job.requirements
              .map((item, idx) =>
                item.trim() ? <li key={idx}>{item.trim()}</li> : null
              )}
          </ul>
        </div>
      )}

      {/* Benefits */}
      {job.benefits && (
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Benefits</h3>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 text-left">
            {job.benefits.map((benefit, idx) => (
              <li key={idx}>{benefit}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Final Apply Button */}
      <div className="text-center">
        <Link to={`/apply/${job._id}`}>
        <button className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-8 py-3 rounded-lg font-medium text-sm 
        hover:opacity-90 transition">
          Apply for this Position
        </button>
        </Link>
      </div>
    </div>
    </div>
    <Footer />
    </>
  );
}

export default Jobdetails;
