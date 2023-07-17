import React from 'react'
import {BiBriefcase,BiNotification,BiBookmark,BiMessageAltDetail} from "react-icons/bi";
import { Link } from 'react-router-dom';
import { useSnapshot } from 'valtio';
import state from '../../store/state';

const CreatedJobs=()=>{
  return(
    <Link to="/tabs/company-jobs" className='flex bg-white rounded-md p-5 justify-between items-center cursor-pointer border-b-4 border-dblue md:w-60 lg:w-56 xl:w-60' >
    <span className=' bg-vlblue p-4 rounded-md'>
      <BiBriefcase className='text-dblue text-5xl font-bold'/>
    </span>
    <span className='flex flex-col gap-5'>
      <span className='text-dblue text-5xl font-bold'>22</span>
      <span>Created Jobs </span>
    </span>
  </Link>
  )
}
const CandidatesApplied=()=>{
  return(
    <Link to="/tabs/company-jobs" className='flex bg-white rounded-md p-5 justify-between items-center cursor-pointer border-b-4 border-dblue md:w-60 lg:w-56 xl:w-60' >
    <span className=' bg-vlblue p-4 rounded-md'>
      <BiBriefcase className='text-dblue text-5xl font-bold'/>
    </span>
    <span className='flex flex-col gap-5'>
      <span className='text-dblue text-5xl font-bold'>22</span>
      <span>Created Jobs </span>
    </span>
  </Link>
  )
}
const AppliedJobs=()=>{
  return(
<Link to="/tabs/company-jobs" className='flex bg-white rounded-md p-5 justify-between items-center cursor-pointer border-b-4 border-dblue md:w-60 lg:w-56 xl:w-60' >
    <span className=' bg-vlblue p-4 rounded-md'>
      <BiBriefcase className='text-dblue text-5xl font-bold'/>
    </span>
    <span className='flex flex-col gap-5'>
      <span className='text-dblue text-5xl font-bold'>22</span>
      <span>Jobs Applied </span>
    </span>
  </Link>
  )
}
const ProfileVisits=()=>{
  return(
  <div className='flex bg-white rounded-md p-5  justify-between items-center border-b-4 border-red md:w-60 lg:w-56 xl:w-60' >
    <span className=' bg-lred p-4 rounded-md'>
      <BiNotification className='text-red text-5xl font-bold'/>
    </span>
    <span className='flex flex-col gap-5'>
      <span className='text-red text-5xl font-bold'>22</span>
      <span className='text-wrap'>Profile Visits </span>
    </span>
  </div>
  )
}

const Messages=()=>{
  return(
  <div className='flex bg-white rounded-md p-5  justify-between items-center border-b-4 border-green  md:w-60 lg:w-56 xl:w-60' >
    <span className=' bg-lgreen p-4 rounded-md'>
      <BiMessageAltDetail className='text-green text-5xl font-bold'/>
    </span>
    <span className='flex flex-col gap-5'>
      <span className='text-green text-5xl font-bold'>22</span>
      <span>Messages </span>
    </span>
  </div>
  )
}
const SavedResumes=()=>{
  return(
  <Link to="/tabs/saved-resume" className='flex bg-white rounded-md p-5 justify-between items-center border-b-4 border-green md:w-60 lg:w-56 xl:w-60' >
    <span className=' bg-lgreen p-4 rounded-md'>
      <BiBookmark className='text-green text-5xl font-bold'/>
    </span>
    <span className='flex flex-col gap-5'>
      <span className='text-green text-5xl font-bold'>22</span>
      <span className='text-wrap'>Saved Resumes </span>
    </span>
  </Link>
  )
}

const TopTabs = () => {
  const snap=useSnapshot(state)
  return (
    <div  className='text-red-100 col-span-2'>
     <div className='w-full flex flex-col md:flex-row justify-around   gap-5 text-right'>

     {snap.accountType==="employer" && <CreatedJobs/>}
      {snap.accountType==="employer" && <CandidatesApplied/>}
      {snap.accountType==="employer" && <SavedResumes/>}
      {snap.accountType==="candidate" && <AppliedJobs/>}
     {snap.accountType==="candidate" && <ProfileVisits/>}
      {snap.accountType==="candidate" && <Messages/>}
    

    </div>
  </div>
  )
}

export default TopTabs