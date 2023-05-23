import React from 'react'

import {BiBriefcase,BiNotification,BiBookmark,BiMessageAltDetail} from "react-icons/bi";

const Notifications = () => {

    const notifications=()=>{
       const arr= [1,2,3,4,5,6]

       const notis=arr.map((notification,index)=>(
        <div key={index}>
            <p className='flex gap-2 items-center'>
                <span className='text-green bg-lgreen p-2 rounded-md'><BiBriefcase/> </span>
                <span>
                    <span className='font-bold'>John Doe</span>
                    <span className='text-dgray'> applied for a job</span>
                    <span className='text-green'> Front End Developer</span>
                </span>
            </p>
        </div>
        ))
        return(
            <div className='flex flex-col gap-6'>
                {notis}
            </div>
        )

    }
  return (
    <div className='bg-white pt-16 px-6 relative'>
        <h3 className='font-bold absolute top-6'>Notifications</h3>
        {notifications()}
    </div>
  )
}

export default Notifications