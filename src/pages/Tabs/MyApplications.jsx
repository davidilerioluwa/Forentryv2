import React,{useEffect} from 'react'
import state from '../../store/state'
import { useSnapshot } from 'valtio'
import JobsApplied from "../../components/dashboardComponents/JobsApplied"
import {BiBriefcase,BiCurrentLocation,BiTime,BiMoney} from "react-icons/bi"


const Jobs=()=>{
  const jobs=[1]
  return(
      <div className='grid grid-cols-1  gap-5'>
          {jobs.map((job,index)=>(
              <div className='flex flex-col p-5 border border-lgray rounded-md gap-4' key={index}>
                  <div className='flex gap-4'>
                      {/* <div className='bg-black basis-[50px] h-[50px] rounded-full'></div> */}
                          <img className='bg-black basis-[50px] h-[50px] rounded-full' src='/images/netflix.jfif' alt=""/>
                          <div className='grow flex flex-col gap-2'>
                              <h2 className='font-bold'>UI/UX designer</h2>
                              <div className='flex flex-col justify-between sm:flex-row lg:flex-col text-dgray'>
                                  <span className='flex items-center gap-1'><BiBriefcase/><span>Netflix</span></span>
                                  <span className='flex items-center gap-1'><BiCurrentLocation/><span>California, USA</span></span>
                                  <span className='flex items-center gap-1'><BiTime/><span>2 days ago</span></span>
                                  <span className='flex items-center gap-1'><BiMoney/><span>25k-35k</span></span>
                              </div>
                          </div>
                  </div>
                  <div className='flex flex-wrap gap-2 '>
                      <span className='bg-lgreen text-green py-1 px-3 rounded-md text-xs'>Full Time</span>
                      <span className='bg-lred text-red py-1 px-3 rounded-md text-xs'>Private</span>
                      <span className='bg-vlblue text-dblue py-1 px-3 rounded-md text-xs'>Urgent</span>
                  </div>
              </div>
          ))}
      </div>
  )
}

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