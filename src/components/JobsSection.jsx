import React, { useState,useEffect } from 'react'
import JobsList from './JobsList'
import JobDetails from './homePageComonents/JobDetails'
import { useParams } from 'react-router-dom'
import Search from './Search'
import jobsArr from '../store/jobsArr'

const JobsSection = () => {
    const [jobId,setJobId]=useState("")
    const {id}=useParams()
    console.log(id);

    useEffect(()=>{
        setJobId(jobsArr[0].jobId)
        {id && setJobId(id)}
      
    },[id])
   
  return (
    <div className=''>
        {/* this displays the search only if there is an id in the jobs url */}
        {id && <Search/>}
        <div  
        className='grid md:grid-cols-2 gap-10 p-10 lg:w-10/12 m-auto'
        >
        <JobsList setJobId={setJobId} id={id}/>
        <JobDetails jobId={jobId} id={id}/>
        </div>
    </div>
  )
}

export default JobsSection