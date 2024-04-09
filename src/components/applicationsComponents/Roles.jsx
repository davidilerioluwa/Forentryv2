import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ApplicationsComponents from './CandidatesComponent'
import {AiOutlineSearch,AiOutlineSliders,AiFillEye,AiFillUpCircle, AiOutlineEdit, AiFillDownCircle} from "react-icons/ai"
import { BsFillTrashFill } from 'react-icons/bs'

const Roles = ({role}) => {
    const [display,setDisplay]=useState(true)
    const navigate=useNavigate()
  return (
    <div className='w-full  p-4'>
        <div className='bg-dblue mb-2 rounded-md text-white p-3 flex justify-between items-center'>
          <h3 className='text-xs font-bold'>Role - Senior {role} Developer</h3>
          <div className='flex gap-3'>
            <button onClick={()=>navigate("/manageJob/viewApplicants")}  className='text-xs border border-white p-1 rounded-md'>View Applications</button>
            <span onClick={()=>navigate("/EditJob")}><AiOutlineEdit/></span>
            <span onClick={()=>navigate("/manageJob/viewJob")}><AiFillEye/></span>
            <span><BsFillTrashFill/></span>
            <span onClick={()=>{
                setDisplay(!display)
                console.log(display);
            }}>{display?<AiFillUpCircle/>:<AiFillDownCircle/>}</span>
          </div>
        </div>
        <div className={`${display?"":"hidden"}`}>
            <div className={`rounded-md flex flex-wrap md:grid grid-cols-2 gap-4 `}>
            <ApplicationsComponents/>
            <ApplicationsComponents/>
            </div>
        </div>
      </div>
  )
}

export default Roles