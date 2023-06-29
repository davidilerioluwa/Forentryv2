import './App.css';
import Footer from './components/Footer';
import Main from './pages/Main';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import PostJob from './pages/PostJob';
import Jobs from './pages/Jobs';
import SingleJob from './pages/SingleJob';
import Tabs from './pages/Tabs';
import Dashboard from './pages/Tabs/Dashboard';
import React from 'react';
import JobsSection from './components/JobsSection';
import CompanyProfile from './pages/Tabs/CompanyProfile';
// import JobPostPreview from './components/JobPostPreview';

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='' element={<Main />} />
        <Route path='post-job' element={<PostJob />}/>
        {/* <Route path='post-job/preview' element={<JobPostPreview/>}/> */}
        <Route path='jobs' element={<JobsSection />} />
        <Route path='jobs/:id' element={<JobsSection />} />
        <Route path='jobs/single-job' element={<SingleJob />} />
        <Route path='tabs' element={<Tabs/>}>       
          <Route path="dashboard" element={<Dashboard/>}/>
          <Route path="companyProfile" element={<CompanyProfile/>}/>
        </Route>      
      </Routes>
      <Footer />
    </>
  );
}

export default App;
