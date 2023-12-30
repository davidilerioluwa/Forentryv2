import React from 'react'

const CurrentJobs = () => {
  return (
    <div>
        <h1 className='font-bold'>Current Jobs Open</h1>
        <div className='flex flex-col gap-2 w-full text-xs py-4'>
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
        <div className='w-full px-2'>
            <button className='py-2  px-4 text-white bg-dblue rounded-md mt-2 w-full md:w-fit'>Post Job</button>
        </div>
    </div>
  )
}

export default CurrentJobs