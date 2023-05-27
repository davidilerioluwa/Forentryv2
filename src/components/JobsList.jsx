import React, { useEffect } from 'react'
import { BiBriefcase,BiCurrentLocation,BiTime,BiMoney } from 'react-icons/bi'
import { Link } from 'react-router-dom'
import jobsArr from '../store/jobsArr'

const JobsList = ({setJobId,id}) => {


    const Jobs=({job})=>{
       
        return(
            <Link 
            to={`/jobs/${job.jobId}`}
            id={job.jobId}
            className='flex flex-col p-5 border border-lgray rounded-md gap-4 bg-white drop-shadow-lg'
            >
                        <div className='flex gap-4'>
                                <img className='bg-black basis-[50px] h-[50px] rounded-full' src='/images/netflix.jfif'/>
                                <div className='grow flex flex-col gap-2'>
                                    <h2 className='font-bold font-xs m-0'>{job.jobTitle}</h2>
                                    <div className='flex flex-col w-10/12 justify-between sm:flex-row md:flex-col text-dgray'>
                                        <span className='flex items-center gap-1'><BiBriefcase/><span>{job.employer}</span></span>
                                        <span className='flex items-center gap-1'><BiCurrentLocation/><span>{job.location}</span></span>
                                        <span className='flex items-center gap-1'><BiTime/><span>2 days ago</span></span>
                                        <span className='flex items-center gap-1'><BiMoney/><span>{job.salary}</span></span>
                                    </div>
                                    <div className='flex flex-wrap gap-4 '>
                                        {job.tags.map((tag,i)=>(
                                        <span 
                                        key={i}
                                        className={`${i===0?"bg-vlblue text-dblue":""}  ${i===1?"bg-lred text-red":""} ${i===2?"bg-lgreen text-green":""} py-1 px-3 rounded-md text-xs`}
                                        >{tag}</span>
                                        ))}
                                    </div>
                                </div>
                        </div>
            </Link>
        )
    }

  return (
    <div className={`flex flex-col gap-5 ${id?"hidden":"flex"} md:flex`}>
        {jobsArr.map((job,index)=><Jobs key={index} job={job}/>)}
    </div>
  )
}

export default JobsList