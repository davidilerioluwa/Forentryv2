import React from 'react'
import jobDetails from "../../store/jobDetails"

const JobDetails = ({jobId}) => {

    const details= jobDetails.find((job)=> job.jobId===jobId)
  return (
    <div 
    style={{height:"80vh",left:"50vw",position:"sticky",top:"100px"}}
    className='bg-white rounded-md'>
        {details && <div>{details.jobTitle}</div>}
    </div>
  )
}

export default JobDetails