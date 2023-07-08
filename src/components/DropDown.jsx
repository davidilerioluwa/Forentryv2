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
import { Link,useNavigate } from 'react-router-dom';
function DropDown({position,setOpenDropdown}) {

  const snap=useSnapshot(state)
  const tab=state.tab

  const [activeResumeStyle,setActiveResumeStyle]=useState("")
  const [activeAppliedJobsStyle,setActiveAppliedJobsStyle]=useState("")
 const navigate=useNavigate()

  return (
    <div onClick={()=>setOpenDropdown(false)}> 
      <div className={`bg-white text-center border-dgray border rounded-md  w-[250px] md:w-[250px]  sm:p-2 p-4 z-20 ${position}  overflow-y-auto`}>
        <ul className='flex flex-col items-start justify-center overflow-y-auto'>
          <li onClick={()=>navigate("/tabs/dashboard")} className={`flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="dashboard"?"bg-dblue text-white":""}`}>
            <span onClick={()=>setOpenDropdown(false)}><Link to="/tabs/dashboard"> My Dashboard</Link></span> <AiOutlineHome />
          </li>
          <li onClick={()=>navigate("/tabs/companyProfile")} className={`flex items-center justify-start gap-3   text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="companyProfile"?"bg-dblue text-white":""}`}>
            <Link to="/tabs/companyProfile"><span onClick={()=>setOpenDropdown(false)}>Company Profile</span> </Link><AiOutlineProfile />
          </li>
          <li onClick={()=>navigate("/tabs/saved-resume")} className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="savedResume"?"bg-dblue text-white":""}`}>
          <Link to="/tabs/saved-resume"><span onClick={()=>setOpenDropdown(false)}>Saved Resume</span></Link><AiOutlineFileAdd />
          </li>
          <li onClick={()=>navigate("/tabs/company-jobs")} className={`flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer ${tab==="companyJobs"?"bg-dblue text-white":""}`}>
          <Link to="/tabs/company-jobs"><span onClick={()=>setOpenDropdown(false)}>Company Jobs</span></Link> <MdOutlineAssuredWorkload />
          </li>
          <li className='flex items-center justify-start gap-3 my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
            <span>Applications</span> <MdOutlineWorkspacePremium />
          </li>
          <li onClick={()=>navigate("/tabs/messages")} className='flex items-center justify-start gap-3 my-1 md:my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
            <span>Messages</span> <MdOutlineMessage />
          </li>
          <li className='flex items-center justify-start  my-1 md:my-3  text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
            <span>Settings</span> <RiLockPasswordLine />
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
          {/* <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-dblue w-full p-2 rounded-md text-dgray hover:text-white cursor-pointer'>
            <span>Delete Account</span> <AiOutlineDelete />
          </li> */}
        </ul>
      </div>
    </div>
  );
}

export default DropDown;
