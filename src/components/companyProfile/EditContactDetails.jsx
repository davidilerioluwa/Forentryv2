import React from 'react'

const EditContactDetails = ({setShowEditContactDetails}) => {
  return (
    <div className=' fixed top-0 left-0 w-full h-full bg-black bg-opacity-20 flex items-center justify-center p-4'>
        <span className='absolute top-2 right-2'>x</span>
        <form className='relative bg-white w-full sm:w-80  px-10 py-12 rounded-md flex flex-col gap-2'>
            <span className='absolute top-2 right-2 text-dblue cursor-pointer border border-dblue rounded-md w-8 h-8 text-center text-xl' onClick={()=>setShowEditContactDetails(false)}>x</span>
            <h3 className=' font-bold text-center text-vdblue mb-2'>Update Contact Details</h3>
            <div className='flex flex-col gap-2'>
                <input className='border border-vlblue rounded-md outline-0 p-2' placeholder='phone number'/>
            </div>
            <div className='flex flex-col gap-2'>
                <input className='border border-vlblue rounded-md outline-0 p-2' placeholder='email'/>
            </div>
            <button className='text-dblue bg-white border border-dblue rounded-md py-2' type='submit'>Save</button>
        </form>
    </div>
  )
}

export default EditContactDetails