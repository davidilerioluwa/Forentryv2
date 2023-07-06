import React,{useEffect} from 'react'
import ViewResumeCard from '../../components/SavedResumeComponents/ViewResumeCard'
import { useSnapshot } from 'valtio'
import state from '../../store/state'

const SavedResume = () => {
  const snap=useSnapshot(state)
    useEffect(()=>{
        state.tab="savedResume"
        return(()=>{state.tab=""})
      },[])
  return (
    <div className=' md:p-4'>
        <div className='drop-shadow-xl bg-white rounded-md '>
           <div className='p-4 gap-4 md:p-10 py-4 flex justify-between text-vdblue'>
              <h2 className='md:text-2xl font-bold '>Saved Resumes</h2>
              <span className='md:text-lg'>6 Saved Resumes</span>
          </div>
          <div className=' p-4 rounded-md flex flex-wrap md:grid grid-cols-2 gap-4'>
            <ViewResumeCard/>
            <ViewResumeCard/>
            <ViewResumeCard/>
            <ViewResumeCard/>
            <ViewResumeCard/>
            <ViewResumeCard/>
          </div>
       </div>
    </div>
  )
}

export default SavedResume