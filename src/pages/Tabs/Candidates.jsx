import React from 'react'
import ApplicationsComponents from '../../components/applicationsComponents/ApplicationsComponent'
import {AiOutlineSearch,AiOutlineSliders} from "react-icons/ai"

const candidates = () => {
  return (
    <div className=' md:p-4'>
    <div className='drop-shadow-xl bg-white rounded-md '>
       <div className='p-2 gap-4 md:gap-20 lg:gap-32 xl:gap-40 md:p-2 py-4 flex flex-col md:flex-row justify-center md:justify-start items-center text-vdblue '>
          <h2 className='text-xl md:text-2xl font-bold  text-center md:text-left'>Candidates</h2>
          <div className='flex gap-2 bg-white border-2 border-dblue p-1  items-center text-2xl rounded-md text-dblue w-fit'>
              <div className='flex gap-2 items-center'>
                <label className=''><AiOutlineSliders/></label>
                <input type='text' placeholder='search by role or applicant name' className='text-sm outline-none  xs:w-40 md:w-60 truncate'/>
              </div>
              <button className='bg-dblue text-white px-2 xs:px-4 py-2 rounded-md text-xs md:text-md'>Search</button>
          </div>
      </div>
      <div className='w-full  p-4'>
        <div className='bg-dblue mb-2 rounded-md text-white p-3 flex justify-between items-center'>
          <h3 className='text-xs font-bold'>Role - Senior Front-End Developer</h3>
          <div className='flex gap-3'>
            <button  className='text-xs border border-white p-1 rounded-md'>View Applications</button>
            <span>E</span>
            <span>s</span>
            <span>b</span>
            <span>D</span>
          </div>
        </div>
        <div className=' rounded-md flex flex-wrap md:grid grid-cols-2 gap-4'>
          <ApplicationsComponents/>
          <ApplicationsComponents/>
        </div>
      </div>
      <div className='w-full  p-4'>
        <div className='bg-dblue mb-2 rounded-md text-white p-3 flex justify-between items-center'>
          <h3 className='text-xs font-bold'>Role - Senior Backend-End Developer</h3>
          <div className='flex gap-3'>
            <button  className='text-xs border border-white p-1 rounded-md'>View Applications</button>
            <span>E</span>
            <span>s</span>
            <span>b</span>
            <span>D</span>
          </div>
        </div>
        <div className=' rounded-md flex flex-wrap md:grid grid-cols-2 gap-4'>
          <ApplicationsComponents/>
          <ApplicationsComponents/>
        </div>
      </div>
      <div className='w-full  p-4'>
        <div className='bg-dblue mb-2 rounded-md text-white p-3 flex justify-between items-center'>
          <h3 className='text-xs font-bold'>Role - Senior Designer</h3>
          <div className='flex gap-3'>
            <button  className='text-xs border border-white p-1 rounded-md'>View Applications</button>
            <span>E</span>
            <span>s</span>
            <span>b</span>
            <span>D</span>
          </div>
        </div>
        <div className=' rounded-md flex flex-wrap md:grid grid-cols-2 gap-4'>
          <ApplicationsComponents/>
          <ApplicationsComponents/>
        </div>
      </div>
   </div>
</div>
  )
}

export default candidates