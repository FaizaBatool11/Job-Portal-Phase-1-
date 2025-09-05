import './App.css';
import Homepage from './pages/Homepage.jsx';
import Jobs from './pages/Jobs/Jobs.jsx';
import Jobdetails from './pages/Jobs/Jobdetails.jsx';
import Companies from './pages/Companies.jsx';
import ForEmployers from './pages/ForEmployers.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Header from './Components/shared/Header.jsx';
import Jobapplicationform from './pages/Jobs/Jobapplicationform.jsx';
import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { jobsContext } from './jobsContext.js';
function App() {
const [Jobsdata, setJobsdata] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001')
    .then(res => res.json())
    .then(data => {
      console.log('Fetched Data: ', data);
      setJobsdata(data);
    })
    .catch(error => console.error('Error fetching jobs:', error));
  },[]);
  return (
    <jobsContext.Provider value={{Jobsdata, setJobsdata}}>
    <div className="App">
      <Header />
    <Routes>
        <Route path='/' element={<Homepage />}></Route>
        <Route path='/Jobs' element={<Jobs />}></Route>
        <Route path='/Jobs/:id' element={<Jobdetails />}></Route>
        <Route path='/apply/:id' element={<Jobapplicationform />} />
        <Route path='/Companies' element={<Companies />}></Route>
        <Route path='/ForEmployers' element={<ForEmployers />}></Route>
        <Route path='/Login' element={<Login />}></Route>
        <Route path='/Signup' element={<Signup />}></Route>
    </Routes>
    </div>
    </jobsContext.Provider>
  );
}

export default App;
