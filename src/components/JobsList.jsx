import React, { useEffect } from 'react'
import { BiBriefcase,BiCurrentLocation,BiTime,BiMoney } from 'react-icons/bi'
import { Link, useNavigate } from 'react-router-dom'
import jobsArr from '../store/jobsArr'
import axios from 'axios'




const Jobs=({job})=>{
    const navigate=useNavigate()
    const viewport=window.innerWidth
    return(
        <div 
            to={`/jobs/${job.jobId}`}
            id={job.jobId}
            className='flex flex-col p-5 border border-lgray rounded-md gap-4 bg-white drop-shadow-lg cursor-pointer'
            onClick={()=>{
                {viewport>1024?setJobId(job.jobId):navigate(`/jobs/${job.jobId}`)}
                }}
        >
                    <div className='flex gap-4 items-center'>
                            <img className=' w-12 h-12 object-cover  border-lgray border-2' src={job.icon}/>
                            <div className='grow flex flex-col gap-2'>
                                <h2 className='font-bold font-xs m-0'>{job.jobTitle}</h2>
                                <div className='flex flex-col w-10/12 justify-between sm:flex-row md:flex-col text-dgray'>
                                    <span className='flex items-center gap-1'><BiBriefcase/><span>{job.employer}</span></span>
                                    <span className='flex items-center gap-1'><BiCurrentLocation/><span>{job.location}</span></span>
                                    <span className='flex items-center gap-1'><BiTime/><span>2 days ago</span></span>
                                    <span className='flex items-center gap-1'><BiMoney/><span>{job.salary}</span></span>
                                </div>
                            </div>
                            <Link className='bg-dblue text-white p-1.5 text-sm rounded-md hidden md:inline' to={`/jobs/${job.jobId}`}>View Job</Link>
                    </div>
                    <div className='flex flex-wrap gap-4 '>
                                    {job.tags.map((tag,i)=>(
                                    <span 
                                    key={i}
                                    className={`${i===0?"border border-green rounded-md text-green":""}  ${i===1?"border border-red rounded-md text-red":""} ${i===2?"border border-dblue rounded-md text-dblue":""} py-1 px-3 rounded-md text-xs`}
                                    >{tag}</span>
                                    ))}
                    </div>
        </div>
    )
}


const JobsList = ({setJobId,id}) => {
  
    axios.get("https://api.forentry.io/jobs")
    .then((res)=>console.log(res))
    .catch((err)=>console.log(err))

  return (
    // this page becomes hidden on a job detailsPage as shown in the next line
    <div className={`flex flex-col gap-5 ${id?"hidden":"flex"}`}>
        {jobsArr.map((job,index)=><Jobs key={index} job={job}/>)}
    </div>
  )
}

export default JobsList