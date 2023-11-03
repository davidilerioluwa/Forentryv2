import React,{useEffect, useState} from 'react'
import state from '../../store/state'
import { useSnapshot } from 'valtio'
import EditContactDetails from "../../components/companyProfile/EditContactDetails"
import EditCompanyDescription from "../../components/companyProfile/EditCompanyDescription"
import EditCompanyDetails from "../../components/companyProfile/EditCompanyDetails"
import {BsSearch} from "react-icons/bs"
import CompanyInformation from '../../components/companyProfile/CompanyInformation'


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
    <div className='p-3 xs:p-4  flex flex-col gap-2'>
        <div className=' p-4 gap-4 md:gap-20 lg:gap-32 xl:gap-40 md:p-2 py-4 flex flex-col md:flex-row justify-center md:justify-start items-center text-vdblue '>
          <div className='flex flex-col'>
            <h2 className='text-xl md:text-2xl font-bold  text-center md:text-left'>Company Profile</h2>
            <span>update profile</span>
          </div>
      </div>
      <div className='flex justify-between items-center bg-white rounded-md p-2 border border-dblue'>
            <div className='flex gap-2'>
                <div className='bg-black text-white rounded-full w-12 h-12 text-center flex items-center justify-center p-2'><span>dyson</span></div>
                <div className='flex flex-col'>
                    <span className='text-dblue font-bold'>Dyson Outsourcing Limited</span>
                    <div className='flex gap-2 text-xs'>
                        <span>Peoples culture since 2015</span>
                        <span>|</span>
                        <span>Los Angeles, USA</span>
                    </div>
                </div>
            </div>
            <div className='flex gap-2 text-xs'>
                <span className='text-white bg-dblue p-2 rounded-md'>upload new picture</span>
                <span className='text-white bg-black p-2 rounded-md'>Remove</span>
            </div>
        </div>
        <CompanyInformation/>

    </div>
  )
}

export default CompanyProfile