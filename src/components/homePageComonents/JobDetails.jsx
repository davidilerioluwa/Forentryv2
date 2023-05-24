import React from 'react'
import jobDetails from "../../store/jobDetails"

const JobDetails = ({jobId}) => {

    const details= jobDetails.find((job)=> job.jobId===jobId)
  return (
    <div>
        {details && <div>{details.jobTitle}</div>}
    </div>
  )
}

export default JobDetails