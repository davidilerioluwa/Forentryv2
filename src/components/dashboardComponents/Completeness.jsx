import React from 'react'
import { Link } from 'react-router-dom'
import state from "../../store/state"
import { useSnapshot } from 'valtio'

const Completeness = () => {
    const snap=useSnapshot(state)
  return (
    <Link to="/tab
    s/companyProfile" className='col-span-1 flex flex-col justify-between bg-lgray w-full pt-1 px-2 pb-2 rounded-md cursor-pointer'>
        {/* <div className='flex gap-4'>
            <div className='bg-vlblue h-16 w-16 flex justify-center items-center rounded-md text-dblue font-bold text-lg'>
                <span>Logo</span>
            </div>
            <div className='flex flex-col '>
                <h2 className='font-bold text-lg truncate'>{snap.accountType==="employer"?"CasaSur (Palermo)":"John Doe"}</h2>
                <span>{snap.accountType==="employer"?"20 Jobs":"22 years old"}</span>
            </div>
        </div> */}
        <div className='flex flex-col gap-2 text-xs '>
            <div className='flex justify-between items-center'>
                <span className='flex gap-2 items-center'>
                    <span className='font-bold'>Company Profile</span>
                    <span className='text-dblue font-bold text-sm'>65%</span>
                </span>
                <button className='text-dblue p-1 border border-dblue rounded-md '>Complete Profile</button>
            </div>
            <div className='w-full p-[3px] border border-lblue  flex rounded-md'>
                <span  style={{width: "65%"}} className='bg-dblue h-2 rounded-md ' > </span>
            </div>
        </div>
    </Link>
  )
}

export default Completeness