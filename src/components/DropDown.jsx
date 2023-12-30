import React, { useEffect, useState } from 'react';
import { useSnapshot } from 'valtio';
import {
  AiOutlineHome,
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
import { Link,useNavigate } from 'react-router-dom';



const CandidateDropdown=({tab})=>{

  const navigate=useNavigate()
    return(
      <ul className='flex flex-col items-start justify-center overflow-y-auto'>
          <li onClick={()=>navigate("/tabs/dashboard")} className={`flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="dashboard"?"bg-dblue text-white":""}`}>
            <span onClick={()=>setOpenDropdown(false)}>My Dashboard</span> <AiOutlineHome />
          </li>
          <li onClick={()=>navigate("/tabs/my-profile")} className={`flex items-center justify-start gap-3   text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="myProfile"?"bg-dblue text-white":""}`}>
           <span onClick={()=>setOpenDropdown(false)}>My Profile</span> <AiOutlineProfile />
          </li>
          <li onClick={()=>navigate("/tabs/my-resume")} className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="myResume"?"bg-dblue text-white":""}`}>
            <span onClick={()=>setOpenDropdown(false)}>My Resume</span><AiOutlineFileAdd />
          </li>
          <li onClick={()=>navigate("/tabs/my-applications")} className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="myApplications"?"bg-dblue text-white":""}`}>
            <span onClick={()=>setOpenDropdown(false)}>My Applications</span><MdOutlineAssuredWorkload />
          </li>
          {/* <li onClick={()=>navigate("/tabs/applications")} className='flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
            <span>Applications</span> <MdOutlineWorkspacePremium />
          </li> */}
          <li onClick={()=>navigate("/tabs/messages")} className={` flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="messages"?"bg-dblue text-white":""}`}>
            <span>Messages</span> <MdOutlineMessage />
          </li>
          <li onClick={()=>navigate("/tabs/settings")} className={` flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="settings"?"bg-dblue text-white":""}`}>
            <span>Settings</span> <RiLockPasswordLine />
          </li>
          <li className='flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'
            onClick={()=>{
              alert("sucessfully logged out")
              navigate("/")
              state.loggedIn=false
              setOpenDropdown(false)
              
            }}
          >
            <span>Logout</span> <BiLogOut />
          </li>
        </ul>
    )
}

const EmployerDropdown=({tab})=>{
  const navigate=useNavigate()
    return(
      <ul className='flex flex-col items-start justify-center overflow-y-auto'>
          <li onClick={()=>navigate("/tabs/dashboard")} className={`flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="dashboard"?"bg-dblue text-white":""}`}>
            <span onClick={()=>setOpenDropdown(false)}>Dashboard</span> <AiOutlineHome />
          </li>
          <li onClick={()=>navigate("/tabs/candidates")} className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer  ${tab==="candidates"?"bg-dblue text-white":""}`}>
            <span>Candidates</span> <MdOutlineWorkspacePremium />
          </li>
          <li onClick={()=>navigate("/tabs/companyProfile")} className={`flex items-center justify-start gap-3   text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="companyProfile"?"bg-dblue text-white":""}`}>
           <span onClick={()=>setOpenDropdown(false)}>Company Profile</span> <AiOutlineProfile />
          </li>
          <li onClick={()=>navigate("/tabs/saved-resume")} className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="savedResume"?"bg-dblue text-white":""}`}>
            <span onClick={()=>setOpenDropdown(false)}>Saved Resume</span><AiOutlineFileAdd />
          </li>
          <li onClick={()=>navigate("/tabs/company-jobs")} className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="companyJobs"?"bg-dblue text-white":""}`}>
            <span onClick={()=>setOpenDropdown(false)}>Company Jobs</span><MdOutlineAssuredWorkload />
          </li>
          <li onClick={()=>navigate("/tabs/messages")} className={` flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="messages"?"bg-dblue text-white":""}`}>
            <span>Messages</span> <MdOutlineMessage />
          </li>
          <li onClick={()=>navigate("/tabs/settings")} className={` flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="settings"?"bg-dblue text-white":""}`}>
            <span>Settings</span> <RiLockPasswordLine />
          </li>
          <li className='flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'
            onClick={()=>{
              alert("sucessfully logged out")
              navigate("/")
              state.loggedIn=false
              setOpenDropdown(false)
            }}
          >
            <span>Logout</span> <BiLogOut />
          </li>
        </ul>
    )
}

function DropDown({position,setOpenDropdown}) {
  const snap=useSnapshot(state)
  const tab=snap.tab


  return (
    <div onClick={()=>setOpenDropdown(false)}> 
      <div className={`bg-white text-center border-dgray border rounded-md  w-[250px] md:w-[250px]  sm:p-2 p-4 z-20 ${position}  overflow-y-auto`}>
        {snap.accountType==="employer" && <EmployerDropdown setOpenDropdown={setOpenDropdown} tab={tab}/>}
        {snap.accountType==="candidate" && <CandidateDropdown setOpenDropdown={setOpenDropdown} tab={tab}/>}
      </div>
    </div>
  );
}

export default DropDown;
