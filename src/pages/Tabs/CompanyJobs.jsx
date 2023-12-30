import React,{useEffect} from 'react'
import ManageJobs from '../../components/ManageJobsComponents/ManageJobs'
import { useSnapshot } from 'valtio'
import state from '../../store/state'
import { BsSearch } from 'react-icons/bs'

const CompanyJobs = () => {
  const snap=useSnapshot(state)
    useEffect(()=>{
        state.tab="companyJobs"
        return(()=>{state.tab=""})
      },[])
  return (
    <div className='md:p-4 drop-shadow-2xl'>
      <div className='p-2 gap-4 md:gap-20 lg:gap-32 xl:gap-40 md:p-2 py-4 flex flex-col md:flex-row justify-center md:justify-start items-center text-vdblue '>
          <div className='flex flex-col'>
            <h2 className='text-xl md:text-2xl font-bold  text-center md:text-left'>Manage Jobs</h2>
            <span>You have 50 Jobs listed</span>
          </div>
          <div className='flex gap-2 bg-white border-2 border-dblue p-1  items-center text-2xl rounded-md text-dblue w-fit'>
              <div className='flex gap-2 items-center'>
                <label className='text-sm font-bold text-xl px-2'><BsSearch/></label>
                <input type='text' placeholder='search by role or applicant name' className='text-sm outline-none  xs:w-40 md:w-60 truncate'/>
              </div>
              <button className='bg-dblue text-white px-2 xs:px-4 py-2 rounded-md text-xs md:text-md'>Search</button>
          </div>
        </div>
      <div className='bg-white p-4 rounded-md'>
        <div className='mt-6 text-xs grid sm:grid-cols-2 gap-2 '>
                <ManageJobs/>
                <ManageJobs/>
                <ManageJobs/>
                <ManageJobs/>
                <ManageJobs/>
        </div>
      </div>
    </div>
  )
}

export default CompanyJobs