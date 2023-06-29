import React,{useEffect} from 'react'
import state from '../../store/state'
import { useSnapshot } from 'valtio'

const CompanyProfile = () => {
    const snap=useSnapshot(state)
    useEffect(()=>{
        state.tab="companyProfile"
        return(()=>{state.tab=""})
      },[])
  return (
    <div className='p-3 xs:p-4 '>
        <div className='w-full flex gap-2 sm:gap-4 bg-white border-b-4 border-dblue rounded-md p-2 md:p-8 text-sm sm:text-md'>
            <div className='w-20 h-20 bg-vlblue text-center rounded-md'>Company Logo</div>
            <div>
                <h2 className='font-bold text-lg md:text-2xl'>CasaSur (Palermo)</h2>
                <p className='flex flex-col md:flex-row md:gap-2'>
                    <span>20 Jobs</span>
                    <span className='text-dblue text-2xl border-l-2 hidden md:block'></span>
                    <span>since 20th, january 2023.</span>
                </p>
            </div>
        </div>

    </div>
  )
}

export default CompanyProfile