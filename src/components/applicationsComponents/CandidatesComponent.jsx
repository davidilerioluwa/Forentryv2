import React from 'react'
import {BiBriefcase,BiCurrentLocation} from "react-icons/bi"
import {BsTrash3,BsEye} from "react-icons/bs"
import { useNavigate } from 'react-router-dom'

const ApplicationsComponent = () => {
  const navigate=useNavigate()
  return (
  <div className='flex flex-col p-3 w-full  gap-4 rounded-md bg-white text-xs border border-dblue'>
      <div className='flex gap-2'>
        <div className='bg-dblue w-10 h-10 rounded-full '></div>
        <div className='flex flex-col gap-1'>
          <div className='text-dblue font-bold'>James Shawn</div>
          <div>Front End Developer</div>
          <div>Johannesburg, SA</div>
        </div>
      </div>
      <div className='w-full gap-2 flex flex-col'>
        <div className='w-full grid grid-cols-2 gap-2'>
          <button className='border border-dblue py-2 rounded-md text-dblue'>View Profile</button>
          <button className='border border-dblue py-2 rounded-md text-dblue' onClick={()=>navigate("/resume")}>View Resume</button>
        </div>
        <button onClick={()=>navigate("/tabs/messages")} className='w-full text-center border border-dblue py-2 rounded-md text-dblue'>Send Message</button>
      </div>
  </div>
  )
}

export default ApplicationsComponent