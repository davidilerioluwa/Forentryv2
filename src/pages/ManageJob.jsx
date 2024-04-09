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
  
  useEffect(()=>{
    setActiveTab(params.tab)
    console.log(activeTab);
  },[params.tab])

  const ViewApplicants= ()=>{
  return( <div className='flex flex-col p-3 w-full  gap-4 rounded-md bg-white text-xs border border-dblue'>
  <div className='flex gap-2'>
    <div className='bg-dblue w-10 h-10 rounded-full '></div>
    <div className='flex flex-col gap-1'>
      <div className='text-dblue font-bold'>James Shawn</div>
      <div>Front End Developer</div>
      <div>Johannesburg, SA</div>
    </div>
  </div>
  <div className='w-full gap-2 flex flex-col'>
    <div className='w-full grid grid-cols-2 gap-2'>
      <button className='border border-dblue py-2 rounded-md text-dblue'>View Profile</button>
      <button className='border border-dblue py-2 rounded-md text-dblue'>View Resume</button>
    </div>
    <button className='w-full text-center border border-dblue py-2 rounded-md text-dblue'>Send Message</button>
  </div>
</div>)
  }
  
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
      <div className={`${activeTab==="viewJob"?"":"hidden"}`}><JobDetails jobPreviewDetails={jobDetails[1]} hideTopbar={true}/></div>
      <div className={`${activeTab==="viewApplicants"?"flex flex-col md:grid grid-cols-2 gap-2":"hidden"}`}>
        <ViewApplicants/>
        <ViewApplicants/>
        <ViewApplicants/>
        <ViewApplicants/>
      </div>
    </div>
  )
}

export default ManageJob