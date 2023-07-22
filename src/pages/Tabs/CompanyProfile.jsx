import React,{useEffect, useState} from 'react'
import state from '../../store/state'
import { useSnapshot } from 'valtio'
import EditContactDetails from "../../components/companyProfile/EditContactDetails"
import EditCompanyDescription from "../../components/companyProfile/EditCompanyDescription"
import EditCompanyDetails from "../../components/companyProfile/EditCompanyDetails"
import {BsPencil} from "react-icons/bs"


const CompanyProfile = () => {
    const [showEditContactDetails,setShowEditContactDetails]=useState(false)
    const [showEditCompanyDetails,setShowEditCompanyDetails]=useState(false)
    const [showEditCompanyDescription,setShowEditCompanyDescription]=useState(false)
    const snap=useSnapshot(state)
    useEffect(()=>{
        state.tab="companyProfile"
        return(()=>{state.tab=""})
      },[])
  return (
    <div className='p-3 xs:p-4 '>
        {showEditContactDetails && <EditContactDetails setShowEditContactDetails={setShowEditContactDetails}/>}
        {showEditCompanyDetails && <EditCompanyDetails setShowEditCompanyDetails={setShowEditCompanyDetails}/>}
        {showEditCompanyDescription && <EditCompanyDescription setShowEditCompanyDescription={setShowEditCompanyDescription}/>}
        <div className='w-full flex gap-2 sm:gap-4 bg-white border-b-4 border-dblue rounded-md p-2 md:p-8 text-sm sm:text-md'>
            <div className='w-20 h-20 bg-vlblue text-center rounded-md flex justify-center items-center text-dblue'><span>Logo</span></div>
            <div>
                <h2 className='font-bold text-lg md:text-2xl'>CasaSur (Palermo)</h2>
                <p className='flex flex-col md:flex-row md:gap-2'>
                    <span>20 Jobs</span>
                    <span className='text-dblue text-2xl border-l-2 hidden md:block'></span>
                    <span>since 20th, january 2023.</span>
                </p>
            </div>
        </div>
        <div className=' lg:grid grid-cols-3 gap-3 mt-3'>
            <div className=' col-span-2 flex gap-2 flex-col'>
                <div className='bg-white p-4 rounded-md  border-4 border-dblue'> 
                    <span className='flex justify-between '>
                        <h2 className='font-bold text-lg'>Company description</h2>
                        <span className='text-lg cursor-pointer text-vdblue' onClick={()=>setShowEditCompanyDescription(true)}><BsPencil/></span>
                    </span>
                    <p className='p-4'>
                        We are a 21st century industry leading company with the aim of bringing cutting edge technology to the world, giving you a peek in to the future.
                    </p>
                </div>
                <div className='bg-white p-4 rounded-md  border-4 border-dblue'>
                    <span className='flex justify-between '>
                        <h2 className='font-bold text-lg'>Contact Details</h2>
                        <span className='text-xl cursor-pointer text-vdblue' onClick={()=> setShowEditContactDetails(true)}><BsPencil/></span>
                    </span>
                    <div className='p-4'>
                        <div>
                            <strong className='mr-2'>Email: </strong>
                            <span>company@companydomain.com</span>
                        </div>
                        <div>
                            <strong>Phone: </strong>
                            <span>+156365366</span>
                        </div>

                    </div>
                </div>
            </div>
            <div className='bg-white mt-2 lg:m-0 p-4 rounded-md  border-4 border-dblue' >
                
                 <span className='flex justify-between '>
                    <h2 className='font-bold text-lg'>Company Details</h2>
                    <span  className='text-lg cursor-pointer text-vdblue' onClick={()=>setShowEditCompanyDetails(true)}><BsPencil/></span>
                </span>
                <div className='p-4 flex flex-col gap-2'>
                            <div>
                            <strong className=''>Team Size </strong>
                            <p className=''>20</p>
                            </div>
                            <div>
                            <strong className=''>Location </strong>
                            <p className='m-0'>New Zealand</p>
                            </div>
                </div>
            </div>

        </div>

    </div>
  )
}

export default CompanyProfile