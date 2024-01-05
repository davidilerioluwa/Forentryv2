import React from 'react'
import {BsTrash3,BsEye, BsEyeFill, BsClock, BsClockFill, BsMap} from "react-icons/bs"
import { FaEdit, FaListAlt, FaMapMarkerAlt} from "react-icons/fa"
import { useNavigate } from 'react-router-dom'



const ManageJobs = () => {
  const navigate = useNavigate();
  return (
<div className='flex flex-col p-3 w-full  gap-4 rounded-md bg-white text-xs border border-dblue'>
      <div className='flex gap-2 justify-between items-center'>
        <div className=' '>
          <div className='text-dblue font-bold text-sm cursor-pointer' onClick={()=>navigate("/manageJob")}>UI/UX Designer</div>
          <div className='flex gap-2 '>
            <span className='flex items-center gap-0.5'><FaMapMarkerAlt/> Lagos,NG</span>
            <span className='flex items-center gap-0.5'><BsClockFill/> Part-Time</span>
            <span>Remote</span>
          </div>
          <div><span className='font-bold'>Deadline:</span> December 17,2023</div>
        </div>
        <div className='bg-dblue p-2 rounded-lg text-white font-bold flex items-center gap-1'>
          204 <BsEyeFill/> 
        </div>
      </div>
      <div className='w-full gap-2 flex flex-col'>
        <div className='w-full grid grid-cols-2 gap-2'>
          <button className='border border-dblue py-2 rounded-md text-dblue flex items-center justify-center font-bold gap-1' onClick={()=>navigate("/editJob")}><FaEdit/> Edit Job</button>
          <button className='border border-dblue py-2 rounded-md text-dblue flex items-center justify-center font-bold gap-1' ><FaListAlt/> View Applicants</button>
        </div>
        <button className='w-full text-center border border-dblue py-2 rounded-md text-dblue flex items-center justify-center font-bold gap-1'><BsTrash3/> Delete Job</button>
      </div>
  </div>
  )
}

export default ManageJobs
