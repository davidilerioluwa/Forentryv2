import React, { useState } from 'react'
import JobsList from './JobsList'
import JobDetails from './homePageComonents/JobDetails'

const JobsSection = () => {
    const [jobId,setJobId]=useState("")
   
  return (
    <div className='grid md:grid-cols-2 p-10 lg:w-10/12 m-auto'>
        <JobsList setJobId={setJobId}/>
        <JobDetails jobId={jobId}/>
      </div>
  )
}

export default JobsSection