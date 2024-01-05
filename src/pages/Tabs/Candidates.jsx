import React,{useEffect} from 'react'
import {AiOutlineSliders} from "react-icons/ai"
import Roles from '../../components/applicationsComponents/Roles'
import {BsSearch} from "react-icons/bs"
import state from '../../store/state'
import { useSnapshot } from 'valtio'

const candidates = () => {
 const roles=["Backend","FrontEnd","Designer"]
 const snap=useSnapshot(state)
    useEffect(()=>{
        state.tab="candidates"
        return(()=>{state.tab=""})
      },[])
  return (
<div className=' md:p-4'>
  <div className='drop-shadow-xl bg-white rounded-md '>
       <div className='p-2 gap-4 md:gap-20 lg:gap-32 xl:gap-40 md:p-2 py-4 flex flex-col md:flex-row justify-center md:justify-start items-center text-vdblue '>
          <h2 className='text-xl md:text-2xl font-bold  text-center md:text-left'>Candidates</h2>
          <div className='flex gap-2 bg-white border-2 border-dblue p-1  items-center text-2xl rounded-md text-dblue w-fit'>
              <div className='flex gap-2 items-center'>
                <label className=''><BsSearch/></label>
                <input type='text' placeholder='search by role or applicant name' className='text-sm outline-none  xs:w-40 md:w-60 truncate'/>
              </div>
              <button className='bg-dblue text-white px-2 xs:px-4 py-2 rounded-md text-xs md:text-md'>Search</button>
          </div>
      </div>
      {roles.map((role=><Roles role={role}/>))}
     
  </div>
</div>
  )
}

export default candidates