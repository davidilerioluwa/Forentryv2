import React from 'react'
import ApplicationsComponents from '../../components/applicationsComponents/ApplicationsComponent'
import {AiOutlineSearch,AiOutlineSliders} from "react-icons/ai"

const Applications = () => {
  return (
    <div className=' md:p-4'>
    <div className='drop-shadow-xl bg-white rounded-md '>
       <div className='p-4 gap-4 md:p-10 py-4 flex flex-col md:flex-row justify-center md:justify-between items-center text-vdblue '>
          <h2 className='text-xl md:text-2xl font-bold w-full text-center md:text-left'>Applications</h2>
          <div className='flex gap-2 bg-white border-2 border-dblue p-2 items-center text-2xl rounded-md text-dblue w-fit'>
              <label className=''><AiOutlineSliders/></label>
              <input type='text' placeholder='Enter search query' className='text-sm outline-none  xs:w-fit truncate'/>
              <label><button className='bg-dblue text-white px-2 xs:px-4 py-2 rounded-md text-xs md:text-md'>Search</button></label>
          </div>
          {/* <span className='md:text-lg'>6 Applications</span> */}
      </div>
      <div className=' p-4 rounded-md flex flex-wrap md:grid grid-cols-2 gap-4'>
        <ApplicationsComponents/>
        <ApplicationsComponents/>
        <ApplicationsComponents/>
        <ApplicationsComponents/>
        <ApplicationsComponents/>
        <ApplicationsComponents/>
      </div>
   </div>
</div>
  )
}

export default Applications