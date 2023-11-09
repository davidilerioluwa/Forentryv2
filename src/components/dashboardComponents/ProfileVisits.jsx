import React from 'react'
import {BsArrowUpRight} from "react-icons/bs"

const ProfileVisits = () => {
  return (
    <div className='w-full md:border bg-white drop-shadow-lg border-dblue rounded-md p-2 flex justify-between items-center'>
        <div className='flex flex-col '>
            <span className='text-dblue'>Profile Visits</span>
            <span className='font-bold'>2081</span>
        </div>
        <span className='text-dblue text-xs flex p-1 items-center bg-vlblue rounded-md'> See Details <BsArrowUpRight/></span>
         
    </div>
  )
}

export default ProfileVisits