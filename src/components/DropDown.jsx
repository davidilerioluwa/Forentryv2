import React, { useEffect, useState } from 'react';
import { useSnapshot } from 'valtio';
import {
  AiOutlineHome,
  AiOutlineDelete,
  AiOutlineProfile,
  AiOutlineFileAdd,
} from 'react-icons/ai';
import {
  MdOutlineAssuredWorkload,
  MdOutlineMessage,
  MdOutlineWorkspacePremium,
} from 'react-icons/md';
import { RiLockPasswordLine } from 'react-icons/ri';
import { BiLogOut } from 'react-icons/bi';
import state from '../store/state';
import { Link } from 'react-router-dom';
function DropDown({position,setOpenDropdown}) {

  const snap=useSnapshot(state)
  const tab=state.tab

  const [activeDashboardStyle,setActiveDashboardStyle]=useState("")
  const [activeProfileStyle,setActiveProfileStyle]=useState("")
  const [activeResumeStyle,setActiveResumeStyle]=useState("")
  const [activeAppliedJobsStyle,setActiveAppliedJobsStyle]=useState("")
  const [activeShortlistedJobsStyle,setActiveShortlistedJobsStyle]=useState("")
  const [activeMessagesStyle,setActiveMessagesStyle]=useState("")
  const [activeChangePasswordStyle,setActiveChangePasswordStyle]=useState("")

  useEffect(()=>{
    // this useEffect decides which link to set as active
    switch (tab) {
      case "dashboard":
        setActiveDashboardStyle("bg-dblue text-white")
        break;
      case "profile":
        setActiveProfileStyle("bg-dblue text-white")
      case "resume":
        setActiveResumeStyle("bg-dblue text-white")
      case "appliedJobs":
        setActiveAppliedJobsStyle("bg-dblue text-white")
      case "shortlistedJobs":
        setActiveShortlistedJobsStyle("bg-dblue text-white")
      case "messages":
        setActiveMessagesStyle("bg-dblue text-white")
      case "changePassword":
        setActiveChangePasswordStyle("bg-dblue text-white")
        break;
    }
    
  },[tab])


  return (
    <div className={`bg-white text-center border-dgray border rounded-md  w-[250px] md:w-[300px]  sm:p-2 p-4 z-20  ${position} overflow-y-auto`}>
      <ul className='flex flex-col items-start justify-center overflow-y-auto'>
        <li className={`flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${activeDashboardStyle}`}>
          <span onClick={()=>setOpenDropdown(false)}><Link to="/tabs/dashboard">My Dashboard</Link></span> <AiOutlineHome />
        </li>
        <li className={`flex items-center justify-start gap-3   text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${activeProfileStyle}`}>
          <span>My Profile</span> <AiOutlineProfile />
        </li>
        <li className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${activeResumeStyle}`}>
          <span>My Resume</span> <AiOutlineFileAdd />
        </li>
        <li className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${activeAppliedJobsStyle}`}>
          <span>Applied jobs</span> <MdOutlineAssuredWorkload />
        </li>
        <li className='flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
          <span>Shortlisted jobs</span> <MdOutlineWorkspacePremium />
        </li>
        <li className='flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
          <span>Messages</span> <MdOutlineMessage />
        </li>
        <li className='flex items-center justify-start  my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
          <span>Change password</span> <RiLockPasswordLine />
        </li>
        <li className='flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'
          onClick={()=>{
            state.loggedIn=false
            setOpenDropdown(false)
            alert("sucessfully logged out")
          }}
        >
          <span>Logout</span> <BiLogOut />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
          <span>Delete Account</span> <AiOutlineDelete />
        </li>
      </ul>
    </div>
  );
}

export default DropDown;
