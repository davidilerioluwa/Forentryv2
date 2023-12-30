import React, { useState } from 'react'

const CompanyInformation = () => {
    const [companyName,setCompanyName]=useState("Dyson Outsourcing Limited")
    const [Email,setEmail]=useState("johndoe@gmail.com")
    const [phone,setPhone]=useState({
        countryCode: "+238",
        phoneNumber:"8029383838"
    })
    const [companyDescription,setCompanyDescription]=useState("people's culture since 2015")
  return (
    <div className='p-4 sm:border border-dblue bg-white rounded-md flex flex-col  items-center sm:items-start gap-2'>
        <div className='text-left w-full sm:w-fit text-sm'>
            <h3 className='text-dblue text-lg font-bold'>Company Information</h3>
            <span>Update Company's Information</span>
        </div>
        <form className='w-full sm:w-2/3 flex flex-col gap-2'>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='text-sm sm:font-bold'>Company Name</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5' value={companyName} onChange={(e)=>setCompanyName(e.target.value)}/>
            </div>
            <div className='flex flex-col gap-2 sm:grid grid-cols-2'>
                <div className='flex flex-col gap-0.5 text-sm'>
                    <label className='text-sm sm:font-bold'>Email Address</label>
                    <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5' value={Email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div className='flex flex-col gap-0.5 text-sm items-start w-full'>
                    <label className='text-sm sm:font-bold'>Phone Number</label>
                    <div className='flex items-center justify-center border border-dblue rounded-md sm:border-dgray'>
                        <span className='bg-lgray rounded-md p-1.5 '>+122</span>
                        <input type='number' className='rounded-md p-1.5 ' value={phone.phoneNumber} onChange={(e)=>setPhone(e.target.value)}/>
                    </div>
                </div>
            </div>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='text-sm sm:font-bold'>Company's Description</label>
                <textarea className='border border-dblue rounded-md sm:border-dgray p-1.5' value={companyDescription} onChange={(e)=>setCompanyDescription(e.target.value)}/>
            </div>
        </form>
    </div>
  )
}

export default CompanyInformation