import React,{useEffect} from 'react'
import state from '../../store/state'
import { useSnapshot } from 'valtio'
import JobsApplied from "../../components/dashboardComponents/JobsApplied"

const MyApplications = () => {
    const snap=useSnapshot(state)
    useEffect(()=>{
      state.tab="myApplications"
      return(()=>{state.tab=""})
    },[])
  return (
    <div className='p-4'>
      <h1 className='text-vdblue my-3 font-bold'>MyApplications</h1>
      <div className='bg-white p-4 rounded-md flex flex-wrap justify-between items-center'>
        <JobsApplied/>
        <JobsApplied/>
        <JobsApplied/>
        <JobsApplied/>
      </div>
    </div>
  )
}

export default MyApplications