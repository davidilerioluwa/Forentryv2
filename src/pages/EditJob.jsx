import React from 'react'
import PostJob from './PostJob'
import {BiBriefcase,BiCurrentLocation,BiTime,BiMoney} from "react-icons/bi"

const EditJob = () => {
  return (
    <div className='bg-lgray flex justify-center'>
        <div className='bg-white p-10 w-fit flex flex-col '>
            <div className='w-full bg-white p-4 flex flex-col drop-shadow-md gap-2 items-center rounded-md'>
                <h1 className='font-bold'>UI/UX Designer</h1>
                <div>
                        <div className='flex gap-4 items-center'>
                                <img className=' w-12 h-12 object-cover  border-lgray border-2' src={"/images/netflix.jfif"}/>
                                <div className='grow flex flex-col gap-2'>
                                    <div className='flex flex-col gap-2 justify-between sm:flex-row text-dgray'>
                                        <span className='flex items-center gap-1'><BiBriefcase/><span>Netflix</span></span>
                                        <span className='flex items-center gap-1'><BiCurrentLocation/><span>California</span></span>
                                        <span className='flex items-center gap-1'><BiTime/><span>2 days ago</span></span>
                                        <span className='flex items-center gap-1'><BiMoney/><span>$1000-$10000</span></span>
                                    </div>
                                </div>
                        </div>
                </div>
                <div className='flex gap-6'>
                    <button className='text-dblue bg-white drop-shadow-md rounded-md p-2'>10 Applications</button>
                    <button className='bg-dgray text-white p-2 rounded-md'>Delete Job</button>
                </div>
            </div>
            <PostJob customClasses={"bg-white md:p-0"} removeDropShadow={true}/>
        </div>
    </div>
  )
}

export default EditJob