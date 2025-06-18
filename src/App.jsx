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
import SavedResume from './pages/Tabs/SavedResume';
import CompanyJobs from './pages/Tabs/CompanyJobs';
import Messages from './pages/Tabs/Messages';
import Candidates from './pages/Tabs/Candidates';
import Settings from './pages/Tabs/Settings';
import MyApplications from "./pages/Tabs/MyApplications"
import MyResume from "./pages/Tabs/MyResume"
import MyProfile from "./pages/Tabs/MyProfile"
import EditJob from './pages/EditJob';
import ManageJob from './pages/ManageJob';
import SubmitApplication from './pages/SubmitApplication';
import Resume from "./pages/Resume"
import state from './store/state';
import { useSnapshot } from 'valtio';
import Loading from './components/Loading';
import ActivateAccount from './components/ActivateAccount';

function App() {
  const snap = useSnapshot(state)
  
  // state.userToken=localStorage.getItem("userToken")
  // state.userId=localStorage.getItem("userId")
  // if(state.userToken){state.loggedIn= true}
  return (
    <>
      <Navbar/>
      {snap.showLoading?<Loading/>:""}
      <Routes>
        <Route path='' element={<Main />} />
        <Route path='post-job' element={<PostJob />}/>
        {/* <Route path='postjob/preview' element={<JobPostPreview/>}/> */}
        <Route path='jobs' element={<JobsSection />} />
        <Route path='jobs/:id' element={<JobsSection />} />
        <Route path='jobs/single-job' element={<SingleJob />} />
        <Route path='editJob' element={<EditJob/>}/>
        <Route path='manageJob/:tab' element={<ManageJob/>}/>
        <Route path='submitApplication/:id' element={<SubmitApplication/>}/>
        <Route path="resume" element={<Resume/>}/>
        <Route path='activateAccount/:from' element={<ActivateAccount/>}/>
        <Route path='tabs' element={<Tabs/>}>       
          <Route path="dashboard" element={<Dashboard/>}/>
          <Route path="companyProfile" element={<CompanyProfile/>}/>
          <Route path="saved-resume" element={<SavedResume/>}/>
          <Route path='company-jobs' element={<CompanyJobs/>}/>
          <Route path='messages' element={<Messages/>}/>
          <Route path='candidates'  element={<Candidates/>}/>
          <Route path='settings' element={<Settings/>}/>
          <Route path='my-applications' element={<MyApplications/>}/>
          <Route path='my-resume' element={<MyResume/>}/>
          <Route path='my-profile' element={<MyProfile/>}/>
        </Route>      
      </Routes>
      <Footer />
    </>
  );
}

export default App;
