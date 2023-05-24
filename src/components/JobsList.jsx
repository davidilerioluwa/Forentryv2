import React, { useEffect } from 'react'
import { BiBriefcase,BiCurrentLocation,BiTime,BiMoney } from 'react-icons/bi'

const JobsList = ({setJobId}) => {

    useEffect(()=>{
        setJobId(jobsArr[0].jobId)
    },[])
    const jobsArr=[
    {
        jobId:"1",
        employer:"Netflix",
        jobTitle:"Ui/UX designer",
        location:"California,USA",
        salary:"24k-28k",
        tags:["full-time","Private","urgent"],

    },
    {
        jobId:"2",
        employer:"Netflix",
        jobTitle:"BlockChain Engineer",
        location:"California,USA",
        salary:"24k-28k",
        tags:["full-time","Private","urgent"],

    },
    {
        jobId:"3",
        employer:"Netflix",
        jobTitle:"Backend Web Developer",
        location:"California,USA",
        salary:"24k-28k",
        tags:["full-time","Private","urgent"],

    },
]

    const Jobs=({job})=>{
       
        return(
            <div 
            id={job.jobId}
            className='flex flex-col p-5 border border-lgray rounded-md gap-4'
            onClick={()=>{setJobId(job.jobId)}}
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
            </div>
        )
    }

  return (
    <div className='flex flex-col gap-5'>
        {jobsArr.map((job,index)=><Jobs key={index} job={job}/>)}
    </div>
  )
}

export default JobsList