import React from 'react'
import { useSnapshot } from 'valtio';
import state from '../../store/state';

const ChatListComponent = ({border,setDisplay,chatDetails}) => {
    const snap=useSnapshot(state)
    const chatLength=chatDetails.messages.length
    const lastMessage =chatDetails.messages[chatLength-1]
    console.log(lastMessage.time);
  return (
            <div onClick={()=>{
                setDisplay?setDisplay("chat"):"";
                state.activeChat=chatDetails.id
            
            }} className={`flex justify-between ${border==="border"?" bg-white drop-shadow-lg":""} border-vlblue p-3 rounded-md items-center relative cursor-pointer drop-shadow-2xl`}>
                <div className='flex gap-2 xs:gap-4  '>
                    <span><img className='h-12 w-12 xs:w-16 xs:h-16 bg-vlblue rounded-full object-cover' src={chatDetails.image}/></span>
                    <div className='flex flex-col justify-center'>
                        <h2 className=' font-bold'>{chatDetails.name}</h2>
                        <p className='text-sm hidden xxs:inline'>{border==="border"?lastMessage.message.slice(0,30)+"...":""}</p>
                        <p className='text-sm inline xxs:hidden'>{border==="border"?lastMessage.message.slice(0,15)+"...":""}</p>
                    </div>
                    </div>
                <span className='text-dgray w-12 text-xs'>{border==="border"?lastMessage.time:""}</span>
            </div>
  )
}

export default ChatListComponent
