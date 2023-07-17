import React,{useEffect} from 'react'
import ManageJobs from '../../components/ManageJobsComponents/ManageJobs'
import { useSnapshot } from 'valtio'
import state from '../../store/state'

const CompanyJobs = () => {
  const snap=useSnapshot(state)
    useEffect(()=>{
        state.tab="companyJobs"
        return(()=>{state.tab=""})
      },[])
  return (
    <div className='md:p-4 drop-shadow-2xl'>
        <div className='bg-white p-4 rounded-md'>
            <div className='p-4 gap-4 md:p-10 py-4 flex justify-between text-vdblue'>
              <h2 className='md:text-2xl font-bold '>Job Listings</h2>
              <span className='md:text-lg'>6 Job Listings</span>
            </div>
            <div className='bg-vdblue flex py-4 md:p-4 rounded-md text-center text-white text-xs sm:text-lg'>
                <span className='w-3/12 sm:w-5/12 font-bold'> Title</span>
                <span className='w-3/12 sm:2/12 font-bold'>Applications</span>
                <span className='w-3/12 sm:2/12 font-bold'>Status</span>
                <span className=' w-4/12 sm:3/12 font-bold'>Action</span>
            </div>
            <div className='mt-6 text-xs sm:text-md flex flex-col gap-3'>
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