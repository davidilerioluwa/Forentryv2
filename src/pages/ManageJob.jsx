import React, { useEffect, useState } from 'react'
import JobDetails from '../components/homePageComponents/JobDetails'
import { useSnapshot } from 'valtio'
import jobDetails from '../store/jobDetails'
import {BiBriefcase,BiCurrentLocation,BiTime,BiMoney} from "react-icons/bi"
import {useNavigate,useParams} from "react-router-dom"
const ManageJob = () => {
  const [activeTab,setActiveTab]= useState("viewJob")
  const params=useParams()
  const navigate=useNavigate()
  console.log(params.tab);
  useEffect(()=>{
    setActiveTab(params.tab)
  },[])
  return (
    <div className='md:p-10 bg-lgray flex flex-col gap-2' >
      <div className='w-full'><button className='text-white bg-dgray p-2 rounded-md ml-4 ' onClick={()=>navigate("/tabs/company-jobs")}>Back</button></div>
      <div className='w-full bg-white p-4 flex flex-col drop-shadow-md gap-2 items-center rounded-md'>
                <h1 className='font-bold'>UI/UX Designer</h1>
                <div>
                        <div className='flex gap-4 items-center'>
                                <img className=' w-12 h-12 object-cover  border-lgray border-2' src={"/images/netflix.jfif"}/>
                                <div className='grow flex flex-col gap-2'>
                                    <div className='flex flex-col gap-2 justify-between sm:flex-row text-dgray'>
                                        <span className='flex items-center gap-1'><BiBriefcase/><span>Netflix</span></span>
                                        <span className='flex items-center gap-1'><BiCurrentLocation/><span>California</span></span>
                                        <span className='flex items-center gap-1'><BiTime/><span>2 days ago</span></span>
                                        <span className='flex items-center gap-1'><BiMoney/><span>$1000-$10000</span></span>
                                    </div>
                                </div>
                        </div>
                </div>
                <div className='flex gap-6'>
                    <button className='text-dblue bg-white drop-shadow-md rounded-md p-2' onClick={()=>navigate("/editJob")}>Edit Job</button>
                    <button className='bg-dgray text-white p-2 rounded-md'>Delete Job</button>
                </div>
            </div>
      <div className='bg-dblue p-2 w-full rounded-md flex justify-center gap'>
        <button className={`w-1/2 p-2 rounded-md ${activeTab==="viewJob"?"bg-white text-black":"text-white"}`} onClick={()=>navigate("/manageJob/viewJob")}>View Job</button>
        <button className={`w-1/2 p-2 rounded-md ${activeTab==="viewApplicants"?"bg-white text-black":"text-white"}`} onClick={()=>navigate("/manageJob/viewApplicants")}>View Applicants</button>
      </div>
      <JobDetails jobPreviewDetails={jobDetails[1]} hideTopbar={true}/>
    </div>
  )
}

export default ManageJob