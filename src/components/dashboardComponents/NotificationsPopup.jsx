import React from 'react'
import { BsEnvelopeFill } from 'react-icons/bs';

const NotificationsPopup = ({showPopup,setShowPopup}) => {
    console.log(showPopup);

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
    <div className={`fixed flex items-center justify-center h-screen w-screen bg-black top-0 left-0 z-40  ${showPopup?"":"hidden"}`}
    style={{ backgroundColor: 'rgba(128, 128, 128, 0.7)' }}
    >
      
      <div className="relative bg-white   p-8 m-auto my-80 w-full md:w-4/5 xl:w-2/5 rounded-lg max-h-screen overflow-y-auto">
        <div onClick={()=>setShowPopup(false)} className="absolute top-2 right-2 rounded-md w-8 h-8 bg-red flex items-center justify-center cursor-pointer" >
          <span className=" text-xl text-white pb-1">x</span>
        </div>
        <h1 className="w-full pb-2 text-center font-bold text-dblue">Notifications</h1>
            {notifications()}
      </div>
    </div>
  )
}


export default NotificationsPopup