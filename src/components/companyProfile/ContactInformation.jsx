import React,{useState} from 'react'

const ContactInformation = () => {
    const [companyAddress,setCompanyAddress]=useState("Dyson Outsourcing Limited")
    const [ApartmentNumber,setApartmentNumber]=useState("johndoe@gmail.com")
    const [streetName,setStreetName]=useState("Johnson street")
    const [zipCode,setZipcode]=useState("478238")
    const [state,setState]=useState("Dallas")
    const {country,setCountry}=useState("USA")
  return (
<div className='p-4 border border-dblue bg-white rounded-md flex flex-col gap-2'>
    <div>
        <h3 className='text-dblue text-lg font-bold'>Contact Information</h3>
        <span>Update Company's Contact Information</span>
    </div>
    <form className='w-full sm:w-2/3 flex flex-col items-center gap-2'>
        <div className='flex flex-col gap-2 grid sm:grid-cols-2 w-full'>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Company Address</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5' value={companyAddress} onChange={(e)=>setCompanyAddress(e.target.value)}/>
            </div>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Apartment Number</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5 ' value={ApartmentNumber} onChange={(e)=>setApartmentNumber(e.target.value)}/>
            </div>
        </div>
        <div className='flex flex-col w-full gap-2 grid sm:grid-cols-2'>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Street Name</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5' value={streetName} onChange={(e)=>setStreetName(e.target.value)}/>
            </div>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Zip Code</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5 ' value={zipCode} onChange={(e)=>setZipcode(e.target.value)}/>
            </div>
        </div>
        <div className='flex flex-col gap-2 grid sm:grid-cols-2 w-full' >
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>State</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5 ' value={state} onChange={(e)=>setState(e.target.value)}/>
            </div>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Country</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5' value={country} onChange={(e)=>setCountry(e.target.value)}/>
            </div>
        </div>
    </form>
</div>
  )
}

export default ContactInformation