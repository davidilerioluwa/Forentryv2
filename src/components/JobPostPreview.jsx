import React from 'react'
import JobDetails from './homePageComponents/JobDetails'
import { useSnapshot } from 'valtio'
import state from '../store/state'

const JobPostPreview = () => {
  const snap=useSnapshot(state)
 
  return (
    <div className='bg-vlblue md:p-10  w-full'>
      <JobDetails jobPreviewDetails={snap.jobPostPreview}/>
      <button onClick={()=>console.log(snap)}>
        click
      </button>
      
    </div>
  )
}

export default JobPostPreview