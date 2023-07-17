import React from 'react'
import { Link } from 'react-router-dom'
import state from "../../store/state"
import { useSnapshot } from 'valtio'

const Completeness = () => {
    const snap=useSnapshot(state)
  return (
    <Link to="/tabs/companyProfile" className='col-span-1 flex flex-col justify-between bg-vdblue w-full p-6 h-40 rounded-md text-white cursor-pointer'>
        <div className='flex gap-4'>
            <div className='bg-vlblue h-16 w-16 flex justify-center items-center rounded-md text-dblue font-bold text-lg'>
                <span>Logo</span>
            </div>
            <div className='flex flex-col '>
                <h2 className='font-bold text-lg truncate'>{snap.accountType==="employer"?"CasaSur (Palermo)":"John Doe"}</h2>
                <span>{snap.accountType==="employer"?"20 Jobs":"22 years old"}</span>
            </div>
        </div>
        <div className='flex flex-col gap-2'>
            <span>Company Profile Completeness (65%)</span>
            <div className='bg-vlblue w-full h-2 flex rounded-md'>
                <span  style={{width: "65%"}} className='bg-dblue h-full w-2/3 rounded-md' > </span>
            </div>
        </div>
    </Link>
  )
}

export default Completeness