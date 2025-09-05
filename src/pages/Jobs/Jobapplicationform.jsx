import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { jobsContext } from "../../jobsContext";
import Footer from "../../Components/shared/Footer";
import { CiStar } from "react-icons/ci";
import axios from "axios";

function Jobapplicationform() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob]=useState({});
  // const { Jobsdata } = useContext(jobsContext);
  // const selectedJob = Jobsdata.find(job => job._id === id);
 const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phonenum: "",
    resume: "",
    coverLetter: "",
    linkedin: "",
    github: "",
    portfolio: "",
    startDate: "",
    question: "",
    willingToRelocate: false,
  });

  useEffect(() => {
        axios
        .get(`http://localhost:3001/jobs/${id}`)
        .then(response => {
          console.log("Fetched Data: ", response.data);
          setJob(response.data);
      })
      .catch(error => console.error('Error fetching jobs:', error));
      },[]);

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch(`http://localhost:3001/applyJob`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify({...formData, jobId : id}),
    });

    if (res.ok) {
      alert('Application submitted successfully!');
    } else {
      alert(' Failed to submit application.');
    }
  }catch (err) {
    console.error(err);
    alert(' Server error. Try again.');
  }
};

return (
    <>
    <div className="min-h-screen  w-full bg-gray-50 py-24">
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-xl">
      {/* Job Info Header */}
      {job && job.title && (
        <div className="mb-6 border-b pb-4">
          <div className="flex justify-between items-start">
            <div className="flex items-start gap-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
              alt="Company Logo"
              className="w-14 h-14 mt-8"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{job.title}</h2>
              <p className="text-sm text-gray-600 flex items-center space-x-1">
                <span className="font-semibold text-gray-600">{job.company}</span>
                <span className="text-gray-400 text-bold text-4xl pb-2"> · </span>
                <span className="text-yellow-400 text-bold text-xl"><CiStar /></span>
                <span className="text-gray-600">4.8</span>
                <span>{job.rating}</span>
              </p>
            <div className="flex flex-wrap gap-2 text-sm mt-2">
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">{job.location}</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">{job.type}</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-400 font-semibold">2 days ago</span>
                <span className="bg-gray-100 px-2 py-1 rounded-lg text-blue-600 font-semibold">$90,000 - 120,000</span>
                </div>
            </div>
            </div>
            <Link to={`/Jobs/${id}`}>
              <button className="px-4 py-2 border rounded-md text-sm hover:bg-gray-100 text-gray-800 font-semibold">View Details</button>
            </Link>
          </div>
        </div>
      )}

  {/* Form Starts */}
  <form onSubmit={handleSubmit} className="space-y-6">
  <h3 className="text-lg font-semibold">Application Form</h3>

  {/* Personal Info */}
  <div>
  <h4 className="text-md font-semibold text-gray-700 mb-4">Personal Information</h4>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">Full Name *</label>
      <input
        type="text"
        name="fullname"
        value={formData.fullname}
        onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        required
        className="border p-3 rounded-lg text-sm w-full"
      />
    </div>
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">Email Address *</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        required
        className="border p-3 rounded-lg text-sm w-full"
      />
    </div>
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">Phone Number *</label>
      <input
        type="tel"
        name="phonenum"
        value={formData.phonenum}
        onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        required
        className="border p-3 rounded-lg text-sm w-full"
      />
    </div>
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">Resume/CV *</label>
      <input
        type="text"
        name="resume"
        value={formData.resume}
        onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        required
        className="text-sm border p-3 rounded-lg w-full bg-white"
      />
    </div>
  </div>
</div>
        {/* Additional Info */}
  <div>
  <h4 className="text-md font-semibold text-gray-700 mb-4">Additional Information</h4>

  <div className="mb-4">
    <label className="block text-sm text-gray-600 mb-1 font-semibold">Cover Letter</label>
    <textarea
      name="coverLetter"
      value={formData.coverLetter}
      onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
      rows="4"
      className="w-full border p-3 rounded-lg text-sm"
    />
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">LinkedIn Profile</label>
      <input
        type="url"
        name="linkedin"
        value={formData.linkedin}
        onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        className="border p-3 rounded-lg text-sm w-full"
      />
    </div>
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">GitHub Profile</label>
      <input
        type="url"
        name="github"
        value={formData.github}
        onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        className="border p-3 rounded-lg text-sm w-full"
      />
    </div>
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">Portfolio Website</label>
      <input
        type="url"
        name="portfolio"
        value={formData.portfolio}
        onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        className="border p-3 rounded-lg text-sm w-full"
      />
    </div>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">Earliest Start Date</label>
      <input
        type="date"
        name="startDate"
        value={formData.startDate}
         onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        className="border p-3 rounded-lg text-sm w-full text-white"
      />
    </div>
    <div>
      <label className="block text-sm text-gray-600 mb-1 font-semibold">How did you hear about us?</label>
      <input
        type="text"
        name="question"
        value={formData.question}
         onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        className="border p-3 rounded-lg text-sm w-full"
      />
    </div>
  </div>

  <div className="flex items-center mb-4">
    <input
      type="checkbox"
      name="willingToRelocate"
      checked={formData.willingToRelocate}
       onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
      className="mr-2"
    />
    <label className="text-sm text-gray-700 font-semibold">I am willing to relocate if necessary</label>
  </div>
</div>


        <p className="text-xs text-gray-600 bg-blue-100 p-4 rounded-lg text-purple-700 font-semibold">
          By submitting this application, I certify that all information provided is accurate and complete to the best of my knowledge. 
          I understand that any false statements or omissions may disqualify me from further consideration for employment.
        </p>

        {/* Footer Buttons */}
        <div className="flex justify-end space-x-4">
          <Link to={`/Jobs/${id}`}>
            <button type="button" className="px-4 py-2 border rounded-lg text-gray-800 font-semibold">Back to Details</button>
          </Link>
          <button type="submit" className="text-white px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600">
            Submit Application</button>
        </div>
      </form>
    </div>
    </div>
    <Footer/>
    </>
  );
}

export default Jobapplicationform;