import React from 'react'
import {BiBriefcase,BiCurrentLocation} from "react-icons/bi"
import {BsTrash3,BsEye} from "react-icons/bs"

const ApplicationsComponent = () => {
  return (
    <div className='flex items-center p-3 w-full  gap-4 rounded-md bg-white drop-shadow-2xl'>
    <img className='w-20 h-20 rounded-md' src='/images/john-doe.jpg' alt=""/>
    <div className='flex flex-col'>
        <h2 className='font-bold'>David Promise</h2>
        <span className='flex gap-2 items-center text-sm'><BiBriefcase/> <span>Full-Stack Developer</span></span>
        <span className='flex gap-2 items-center text-sm'><BiCurrentLocation/><span>Lagos, Nigeria</span></span>
        <span className='flex gap-4  my-1 w-fit '>
            <span className='bg-vlblue p-2 rounded-md text-dblue cursor-pointer'><BsEye/></span>
            <span className='bg-vlblue p-2 rounded-md text-dblue cursor-pointer'><BsTrash3/></span> 
            <span className='bg-vlblue p-2 rounded-md text-dblue cursor-pointer'><BsTrash3/></span> 
        </span>
    </div>
</div>
  )
}

export default ApplicationsComponent