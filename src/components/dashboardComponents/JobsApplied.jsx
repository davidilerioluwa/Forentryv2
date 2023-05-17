import React from 'react'
import {BiBriefcase,BiCurrentLocation,BiTime,BiMoney} from "react-icons/bi"

const JobsApplied = () => {
    const Jobs=()=>{
        const jobs=[1,2,3,4]
        return(
            <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5'>
                {jobs.map((job,index)=>(
                    <div className='flex flex-col p-5 border border-lgray rounded-md gap-4' key={index}>
                        <div className='flex gap-4'>
                            {/* <div className='bg-black basis-[50px] h-[50px] rounded-full'></div> */}
                                <img className='bg-black basis-[50px] h-[50px] rounded-full' src='/images/netflix.jfif'/>
                                <div className='grow flex flex-col gap-2'>
                                    <h2 className='font-bold'>UI/UX designer</h2>
                                    <div className='flex flex-col justify-between sm:flex-row lg:flex-col text-dgray'>
                                        <span className='flex items-center gap-1'><BiBriefcase/><span>Netflix</span></span>
                                        <span className='flex items-center gap-1'><BiCurrentLocation/><span>California, USA</span></span>
                                        <span className='flex items-center gap-1'><BiTime/><span>2 days ago</span></span>
                                        <span className='flex items-center gap-1'><BiMoney/><span>25k-35k</span></span>
                                    </div>
                                </div>
                        </div>
                        <div className='flex flex-wrap gap-2 '>
                            <span className='bg-lgreen text-green py-1 px-3 rounded-md text-xs'>Full Time</span>
                            <span className='bg-lred text-red py-1 px-3 rounded-md text-xs'>Private</span>
                            <span className='bg-vlblue text-dblue py-1 px-3 rounded-md text-xs'>Urgent</span>
                        </div>
                    </div>
                ))}
            </div>
        )
    }
  return (
    <div className='bg-white relative mt-4 py-24 px-6'>
        <h3 className='absolute top-6 left-6 font-bold'>Jobs applied for</h3>
        <div>
            {Jobs()}
        </div>
    </div>
  )
}

export default JobsApplied