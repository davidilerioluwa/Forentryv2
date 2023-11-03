import React from 'react'
import { useSnapshot } from 'valtio';
import state from '../../store/state';

const ChatListComponent = ({border,setDisplay,chatDetails}) => {
    const snap=useSnapshot(state)
    const chatLength=chatDetails.messages.length
    const lastMessage =chatDetails.messages[chatLength-1]
    console.log(lastMessage.time);
   const role=chatDetails.role
   console.log(role);
  return (
            <div onClick={()=>{
                setDisplay?setDisplay("chat"):"";
                state.activeChat=chatDetails.id
            
            }} className={`flex justify-between ${border==="border"?" bg-white border border-dblue drop-shadow-lg":""} border-dblue  p-1 rounded-md items-center relative cursor-pointer drop-shadow-2xl w-full`}>
                <div className='flex gap-2 xs:gap-4  '>
                    <span><img className='h-8 w-8 xs:w-12 xs:h-12 bg-vlblue rounded-full object-cover border border-dblue' src={chatDetails.image}/></span>
                        <div className='flex flex-col justify-center'>
                            <h2 className='text-sm text-dblue font-bold'>{chatDetails.name}</h2>
                            <p className='text-xs hidden xxs:inline'>{role.slice(0,30)}</p>
                            <p className='text-xs inline xxs:hidden'>{role.slice(0,15)}</p>
                        </div>
                    </div>
                <div className={` ${border==="border"?"hidden":""} bg-green px-4 py-1 rounded-md text-xs text-white` }>
                    Active
                </div>
                <div className={`flex flex-col text-right gap-1 ${border==="border"?"":"hidden"}` }>
                    <span className='text-xs bg-vlblue p-1 rounded-md'>0 unread</span>
                    <span className='text-dgray w-12 text-xs'>{lastMessage.time}</span>
                </div>
            </div>
  )
}

export default ChatListComponent
