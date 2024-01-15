import React from 'react'

const YourApplications = () => {
  return (
    <div className='flex flex-col gap-2'>
        <h1 className='text-dblue font-bold'>Your Applications</h1>
        <div className='md:border bg-white drop-shadow-lg border-dblue flex justify-between p-2 rounded-md'>
            <span className='flex flex-col gap-2'>
                <span>UI/UX Designer</span>
                <span className='text-dblue font-bold text-xs'>Deadline: 21st August 2023</span>
            </span>
            <span className='flex flex-col gap-2'>
                <span>20 Applicants</span>
                <span className='text-dblue bg-vlblue p-1 rounded-md text-xs'> See details</span>
            </span>
        </div>
        <div className='md:border bg-white drop-shadow-lg border-dblue flex justify-between p-2 rounded-md'>
            <span className='flex flex-col gap-2'>
                <span>UI/UX Designer</span>
                <span className='text-dblue font-bold text-xs'>Deadline: 21st August 2023</span>
            </span>
            <span className='flex flex-col gap-2'>
                <span >20 Applicants</span>
                <span className='text-dblue bg-vlblue p-1 rounded-md text-xs'> See details</span>
            </span>
        </div>
</div>
  )
}

export default YourApplications