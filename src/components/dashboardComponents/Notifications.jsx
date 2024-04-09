import React, { useState } from 'react'
import { BsEnvelopeFill } from 'react-icons/bs';
import {BiBriefcase,BiNotification,BiBookmark,BiMessageAltDetail} from "react-icons/bi";
import NotificationsPopup from './NotificationsPopup';

const Notifications = () => {
    const [showPopup,setShowPopup]=useState(false)
    const notifications=()=>{
        return(
            <div className='text-xs flex flex-col gap-2 '>
                <div className='p-2 bg-white drop-shadow-md md:bg-lgray rounded-md flex gap-2 items-center'>
                    <div className=''><img className=' rounded-full w-8 h-8' src="/images/person1.jpg"/></div>
                    <div className='flex flex-col'>
                        <span>Petr Naskovich Applied sent an application</span>
                        <span className='text-xs text-dgray'>Senior Front End Developer</span>
                    </div>
                </div>
                <div className='p-2 bg-white drop-shadow-md md:bg-lgray rounded-md flex gap-2 items-center'>
                    <span className='text-dblue text-3xl'><BsEnvelopeFill /></span>
                    <span>You have 20 unread messages</span>
                </div>

            </div>
        )

    }
  return (
    <div className='bg-white relative'>
        <NotificationsPopup showPopup={showPopup} setShowPopup={setShowPopup}/>
        <span className='flex justify-between'>
            <h3 className='font-bold top-6 cursor-pointer text-dblue' onClick={()=>setShowPopup(true)}>Notifications</h3>
            <span className='cursor-pointer text-dblue' onClick={()=>setShowPopup(true)}>See all</span>
        </span>
        <div className='p-2'>
            {notifications()}
        </div>
    </div>
  )
}

export default Notifications