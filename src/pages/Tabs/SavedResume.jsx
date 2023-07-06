import React from 'react'
import ViewResumeCard from '../../components/SavedResumeComponents/ViewResumeCard'

const SavedResume = () => {
  return (
    <div className='p-2'>
        <div className='p-10 pb-4'>
            <h2 className='text-xl font-bold'>Saved Resumes</h2>
        </div>
        <div className='bg-white p-4 rounded-md flex flex-wrap md:grid grid-cols-2 gap-4'>
          <ViewResumeCard/>
          <ViewResumeCard/>
          <ViewResumeCard/>
          <ViewResumeCard/>
          <ViewResumeCard/>
          <ViewResumeCard/>
        </div>
    </div>
  )
}

export default SavedResume