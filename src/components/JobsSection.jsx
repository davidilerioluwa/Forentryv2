import React, { useState,useEffect } from 'react'
import JobsList from './JobsList'
import JobDetails from './homePageComponents/JobDetails'
import { useParams } from 'react-router-dom'
import Search from './Search'
import jobsArr from '../store/jobsArr'

const JobsSection = () => {
    const [jobId,setJobId]=useState("")

    // the id is gotten from the params
    const {id}=useParams()

    useEffect(()=>{
      // when no id is provided from the params then the first entry from the jobsArray is set 
        setJobId(jobsArr[0].id)
        
        // but if there is an id from the params that id is set as the curren id and is passed down
        {id && setJobId(id)}
      
    },[id])
  //  console.log();
   
  return (
    <div className=' bg-lgray'>
      <section className=' flex w-full bg-white  border-white border-b md:p-6'>
        <Search/>
      </section>
      <div  
        // this page become a grid with two columns on a job details page since only job details page contains an id
        className={`grid ${id?"":"md:grid-cols-2"} gap-5 lg:gap-10 p-2  lg:px-10 lg:py-5 m-auto`}
        >
        <JobsList setJobId={setJobId} id={id}/>
        <JobDetails jobId={jobId} id={id}/>
        </div>
    </div>
  )
}

export default JobsSection