import React from 'react'
import {BiBriefcase,BiCurrentLocation} from "react-icons/bi"
import {BsTrash3,BsSearch} from "react-icons/bs"

const ViewResumeCard = () => {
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
    <div className='w-full grid grid-cols-2 gap-2'>
        <button className='border border-dblue py-2 rounded-md text-black bg-lgray flex items-center justify-center gap-2 text-sm font-bold'><BsSearch/> <span>View Resume</span></button>
        <button className='border border-dblue py-2 rounded-md text-black bg-lgray flex items-center justify-center gap-2 text-sm font-bold'><BsTrash3/> <span>Delete</span></button>
    </div>
</div>
  )
}

export default ViewResumeCard