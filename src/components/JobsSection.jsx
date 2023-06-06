import React, { useState,useEffect } from 'react'
import JobsList from './JobsList'
import JobDetails from './homePageComponents/JobDetails'
import { useParams } from 'react-router-dom'
import Search from './Search'
import jobsArr from '../store/jobsArr'

const JobsSection = () => {
    const [jobId,setJobId]=useState("")
    const {id}=useParams()
    const viewportWidth=window.innerWidth

    useEffect(()=>{
        setJobId(jobsArr[0].jobId)
        {id && setJobId(id)}
      
    },[id])
   
  return (
    <div className=' bg-vvlblue'>
        {/* this displays the search only if there is an id in the jobs url */}
        {/* {id&& <div className='hidden md:block'><Search/></div>} */}
        <div  
        // this page become a grid with two columns on a job details page 
        className={`grid ${id?"":"md:grid-cols-2"} gap-5 lg:gap-10 p-2  lg:px-10 lg:py-5 m-auto`}
        >
        <JobsList setJobId={setJobId} id={id}/>
        <JobDetails jobId={jobId} id={id}/>
        </div>
    </div>
  )
}

export default JobsSection