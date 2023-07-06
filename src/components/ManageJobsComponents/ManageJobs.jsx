import React from 'react'
import {BsTrash3,BsEye} from "react-icons/bs"

const ManageJobs = () => {
  return (
<div className='flex text-left  border border-vlblue p-4 items-center rounded-md'>
    <div className='w-3/12 sm:w-5/12  flex justify-center'> 
        <img src='/images/google.jfif' className='w-20 h-20 bg-red rounded-md border border-vlblue hidden sm:inline' alt="facebook Logo"/>
        <div className='m-auto flex flex-col'>
            <span className='font-bold wrap sm:text-lg'>Full-Stack web Developer Android</span>
            <span className=''>California, USA</span>
        </div>
    </div>
    <span className='w-2/12 xs:w-3/12 sm:2/12  text-center'>25 <span className='hidden sm:inline'>applicants</span></span>
    <span className=' w-3/12 sm:w-2/12 text-center'> <span className='bg-lgreen p-2 text-green rounded-md'>active</span></span>
    <span className='w-4/12 sm:3/12  text-center flex justify-center gap-2'>
       
            <span className='bg-vlblue p-2 rounded-md text-dblue cursor-pointer'><BsEye/></span>
            <span className='bg-vlblue p-2 rounded-md text-dblue cursor-pointer'><BsTrash3/></span> 
    </span>
</div>
  )
}

export default ManageJobs
