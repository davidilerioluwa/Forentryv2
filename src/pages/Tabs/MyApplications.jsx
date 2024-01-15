import React,{useEffect} from 'react'
import state from '../../store/state'
import { useSnapshot } from 'valtio'
import RecentJobs from "../../components/dashboardComponents/RecentJobs"
import {BiBriefcase,BiCurrentLocation,BiTime,BiMoney} from "react-icons/bi"


const Jobs=()=>{
  const jobs=[1,2,3,4]
  return(
      <div className='flex flex-wrap items-center w-full  justify-center gap-5 sm:grid grid-cols-2'>
          {jobs.map((job,index)=>(
              <div className='flex flex-col p-5 drop-shadow-md bg-white rounded-md gap-4 w-full' key={index}>
                  <div className='flex gap-4'>

                          <img className='bg-black basis-[50px] h-[50px] rounded-full' src='/images/netflix.jfif'/>


                          <div className='grow flex flex-col gap-2'>
                              <h2 className='font-bold'>UI/UX designer</h2>
                              <div className='flex flex-col justify-between  text-dgray'>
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
    <div className='xxs:p-4'>
      <h1 className='text-vdblue my-3 font-bold'>MyApplications</h1>
      <div className='bg-white p-2 xxs:p-4 rounded-md flex justify-center items-center'>
       <Jobs/>
      </div>
    </div>
  )
}

export default MyApplications