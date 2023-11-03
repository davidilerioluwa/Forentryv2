import React, { useState } from 'react'

const CompanyInformation = () => {
    const [companyName,setCompanyName]=useState("Dyson Outsourcing Limited")
    const [Email,setEmail]=useState("johndoe@gmail.com")
  return (
    <div className='p-4 border border-dblue bg-white rounded-md flex flex-col gap-2'>
        <div>
            <h3 className='text-dblue text-lg font-bold'>Company Information</h3>
            <span>Update Company's Information</span>
        </div>
        <form className='w-2/3 flex flex-col gap-2'>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Company Name</label>
                <input type='text' className='border border-dgray p-1 ' value={companyName} onChange={(e)=>setCompanyName(e.target.value)}/>
            </div>
            <div className='flex gap-2 grid grid-cols-2'>
                <div className='flex flex-col gap-0.5 text-sm'>
                    <label className='font-bold'>Email Address</label>
                    <input type='text' className='border border-dgray p-1 ' value={Email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div className='flex flex-col gap-0.5 text-sm'>
                    <label className='font-bold'>Phone Number</label>
                    <input type='text' className='border border-dgray p-1 ' value={companyName} onChange={(e)=>setCompanyName(e.target.value)}/>
                </div>
            </div>
        </form>
    </div>
  )
}

export default CompanyInformation