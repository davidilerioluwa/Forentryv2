import React from 'react'
import {BiBriefcase,BiNotification,BiBookmark,BiMessageAltDetail,BiUser} from "react-icons/bi";
import {BsArrowUpRight} from "react-icons/bs"
import { Link } from 'react-router-dom';
import { useSnapshot } from 'valtio';
import state from '../../store/state';

const CreatedJobs=()=>{
  return(
    <Link to="/tabs/candidates" className='flex md:flex-col bg-white rounded-md p-4 md:p-1.5 xl:p-5 justify-between items-start cursor-pointer drop-shadow-lg md:border-b-8 border-dblue md:w-60 lg:w-52' >
    <span className='flex justify-between w-full items-center'>
      <span className=' bg-dblue rounded-full p-3 border border-white '>
        <BiBriefcase className='text-white text-lg xl:text-3xl font-bold'/>
      </span>
      <span className='text-dblue text-xs flex p-1 items-center hidden md:inline'> See Details <BsArrowUpRight/></span>
    </span>
    <span className='flex flex-col'>
      <span className='text-dblue text-lg xl:text-3xl text-right md:text-left font-bold'>1501</span>
      <span>Applicants </span>
    </span>
  </Link>
  )
}
const Interviews=()=>{
  return(
    <Link to="/tabs/company-jobs" className='flex md:flex-col bg-white rounded-md p-4 md:p-1.5 xl:p-5 justify-between items-start cursor-pointer drop-shadow-lg md:border-b-8 border-lblue md:w-60 lg:w-52' >
    <span className='flex justify-between w-full items-center'>
      <span className=' bg-lblue rounded-full p-3 border border-white '>
        <BiUser className='text-white text-lg xl:text-3xl font-bold'/>
      </span>
      <span className='text-dblue text-xs flex p-1 items-center hidden md:inline'> See Details <BsArrowUpRight/></span>
    </span>
    <span className='flex flex-col'>
      <span className='text-lblue text-lg xl:text-3xl text-right md:text-left font-bold'>901</span>
      <span>Interviews </span>
    </span>
  </Link>
  )
}
const ProfileVisits=()=>{
  return(
    <Link to="/tabs/company-jobs" className='flex md:flex-col bg-white rounded-md p-4 md:p-1.5 xl:p-5 justify-between items-start cursor-pointer drop-shadow-lg md:border-b-8 border-lblue md:w-60 lg:w-52' >
    <span className='flex justify-between w-full items-center'>
      <span className=' bg-lblue rounded-full p-3 border border-white '>
        <BiUser className='text-white text-lg xl:text-3xl font-bold'/>
      </span>
      <span className='text-dblue text-xs flex p-1 items-center hidden md:inline'> See Details <BsArrowUpRight/></span>
    </span>
    <span className='flex flex-col'>
      <span className='text-lblue text-lg xl:text-3xl text-right md:text-left font-bold'>901</span>
      <span>Profile Visits </span>
    </span>
  </Link>
  )
}
const InterviewInvites=()=>{
  return(
    <Link className='flex justify-between w-full md:w-48 xl:w-64 items-center bg-white p-4 md:p-2 rounded-md h-1/2 drop-shadow-lg'>
      <div className='flex items-center justify-between md:justify-start gap-2 w-full md:w-fit'>
        <span className='bg-dblue text-white p-2 rounded-full w-10 h-10'>
          <BiUser className='w-full h-full text-10xl'/>
        </span>
        <span className='flex flex-col text-right md:text-left gap-2'>
          <span className='text-dblue'>621</span>
          <span className='font-bold text-xs'>Interview Invites</span>
        </span>
      </div>
      <span className='text-dblue text-xs flex p-1 items-center bg-lyellow rounded-md hidden md:inline'> See Details <BsArrowUpRight/></span>
    </Link>
  )
}
const Hired=()=>{
  return(
    <Link className='flex justify-between w-full md:w-48 xl:w-64 items-center bg-white p-4 md:p-2 rounded-md h-fit drop-shadow-lg'>
      <div className='flex items-center justify-between md:justify-start gap-2 w-full md:w-fit'>
        <span className='bg-dblue text-white p-2 rounded-full w-10 h-10'>
          <BiUser className='w-full h-full text-10xl'/>
        </span>
        <span className='flex flex-col text-right md:text-left gap-2'>
          <span className='text-dblue'>621</span>
          <span className='font-bold text-xs'>Hired</span>
        </span>
      </div>
      <span className='text-dblue text-xs flex p-1 items-center bg-lyellow rounded-md hidden md:inline'> See Details <BsArrowUpRight/></span>
    </Link>
  )
}
const Messages=()=>{
  return(
    <Link to="/tabs/messages" className='flex justify-between w-full md:w-48 xl:w-64 items-center bg-white p-4 md:p-2 rounded-md h-1/2 drop-shadow-lg'>
      <div className='flex items-center justify-between md:justify-start gap-2 w-full md:w-fit'>
        <span className='bg-lgray text-lblue p-2 rounded-full w-10 h-10'>
          <BiMessageAltDetail className='w-full h-full text-10xl'/>
        </span>
        <span className='flex flex-col text-right md:text-left gap-2'>
          <span className='text-lblue'>621</span>
          <span className='font-bold text-xs'>Messages</span>
        </span>
      </div>
      <span className='text-dblue text-xs flex p-1 items-center bg-vlblue rounded-md hidden md:inline'> See Details <BsArrowUpRight/></span>
    </Link>
  )
}
const CandidatesApplied=()=>{
  return(
    <Link to="/tabs/applications" className='flex bg-white rounded-md p-5 justify-between items-center cursor-pointer border-b-4 border-red md:w-60 lg:w-56 xl:w-60' >
    <span className=' bg-lred p-4 rounded-md'>
      <BiBriefcase className='text-red text-5xl font-bold'/>
    </span>
    <span className='flex flex-col gap-5'>
      <span className='text-red text-5xl font-bold'>22</span>
      <span>Candidates Applied </span>
    </span>
  </Link>
  )
}
const AppliedJobs=()=>{
  return(
    <Link to="/tabs/company-jobs" className='flex md:flex-col bg-white rounded-md p-4 md:p-1.5 xl:p-5 justify-between items-start cursor-pointer drop-shadow-lg md:border-b-8 border-dblue md:w-60 lg:w-52' >
    <span className='flex justify-between w-full items-center'>
      <span className=' bg-dblue rounded-full p-3 border border-white '>
        <BiBriefcase className='text-white text-lg xl:text-3xl font-bold'/>
      </span>
      <span className='text-dblue text-xs flex p-1 items-center hidden md:inline'> See Details <BsArrowUpRight/></span>
    </span>
    <span className='flex flex-col'>
      <span className='text-dblue text-lg xl:text-3xl text-right md:text-left font-bold'>1501</span>
      <span>Jobs Applied </span>
    </span>
  </Link>
  )
}
// const ProfileVisits=()=>{
//   return(
//   <div className='flex bg-white rounded-md p-5  justify-between items-center border-b-4 border-red md:w-60 lg:w-56 xl:w-60' >
//     <span className=' bg-lred p-4 rounded-md'>
//       <BiNotification className='text-red text-5xl font-bold'/>
//     </span>
//     <span className='flex flex-col gap-5'>
//       <span className='text-red text-5xl font-bold'>22</span>
//       <span className='text-wrap'>Profile Visits </span>
//     </span>
//   </div>
//   )
// }

// const Messages=()=>{
//   return(
//   <div className='flex bg-white rounded-md p-5  justify-between items-center border-b-4 border-green  md:w-60 lg:w-56 xl:w-60' >
//     <span className=' bg-lgreen p-4 rounded-md'>
//       <BiMessageAltDetail className='text-green text-5xl font-bold'/>
//     </span>
//     <span className='flex flex-col gap-5'>
//       <span className='text-green text-5xl font-bold'>22</span>
//       <span>Messages </span>
//     </span>
//   </div>
//   )
// }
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
     <div className='w-full h-full flex flex-col md:flex-row justify-around   gap-2 text-right'>

     {snap.accountType==="employer" && <CreatedJobs/>}
      {snap.accountType==="employer" && <Interviews/>}
      {snap.accountType==="employer" && <div className='flex flex-col gap-2'><Hired/><Messages/></div>}
      {snap.accountType==="candidate" && <AppliedJobs/>}
     {snap.accountType==="candidate" && <ProfileVisits/>}
      {snap.accountType==="candidate" &&  <div className='h-full gap-2 flex flex-col justify-between'><InterviewInvites/><Messages/></div>}
    

    </div>
  </div>
  )
}

export default TopTabs