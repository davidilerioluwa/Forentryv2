import React from 'react'
import {AiOutlineUser} from "react-icons/ai"

const LastApplied = () => {
  return (
    <div className='w-full bg-white rounded-md p-4 '>
        <h3 className='font-bold mb-3 '>Last Applied</h3>
        <div>
            <div className='flex gap-3'>
                <div className='w-20 h-20 bg-vlblue rounded-md flex items-center justify-center text-4xl text-dblue'><AiOutlineUser/></div>
                <div>
                    <h3 className='font-bold'>John Doe</h3>
                    <p>24 years old</p>
                </div>
            </div>
            <div className='mt-4'>
                <div  className='mb-2'>
                    <div className='font-bold'>Location</div>
                    <div>California, USA</div>
                </div>
                <div className='mb-2'>
                    <div className='font-bold'>Role </div>
                    <div>Full-stack engineer</div>
                </div>
                <div className='mb-2'>
                    <div className='font-bold'>Location</div>
                    <div>California, USA</div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default LastApplied