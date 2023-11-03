import React, { useState,useEffect } from 'react'
import Chat from '../../components/messagesComponents/Chat'
import ChatList from '../../components/messagesComponents/ChatList'
import { BsSearch } from 'react-icons/bs'

import { useSnapshot } from 'valtio'
import state from '../../store/state'

const Messages = () => {
  const snap=useSnapshot(state)
  useEffect(()=>{
    state.tab="messages"
    return(()=>{state.tab=""})
  },[])
  const [display,setDisplay]=useState("chatList")
  return (
    // a custom class "messagesTab" was created here
    <div className='messagesTab h-screen  flex flex-col'>
        <div className='bg-white rounded-md md:p-4 md:mx-4 mt-4 gap-4 md:gap-20 lg:gap-32 xl:gap-40 md:p-2 py-4 flex flex-col md:flex-row justify-center md:justify-start items-center text-vdblue '>
          <h2 className='text-xl md:text-2xl font-bold  text-center md:text-left'>Messages</h2>
          <div className='flex gap-2 bg-white border-2 border-dblue p-1  items-center text-2xl rounded-md text-dblue w-fit'>
              <div className='flex gap-2 items-center'>
                <label className=''><BsSearch/></label>
                <input type='text' placeholder='search by role or applicant name' className='text-sm outline-none  xs:w-40 md:w-60 truncate'/>
              </div>
              <button className='bg-dblue text-white px-2 xs:px-4 py-2 rounded-md text-xs md:text-md'>Search</button>
          </div>
        </div>
        <div className=' flex  flex-col h-full md:grid grid-cols-12 gap-2 xl:gap-4 md:p-4 items-center justify-center hidden md:inline'>
          <ChatList setDisplay={setDisplay}/>
          <Chat setDisplay={setDisplay}/>
        </div>
        <div className=' flex  flex-col md:grid grid-cols-12 gap-2 xl:gap-4 md:p-4 items-center justify-center md:hidden'>
          {display==="chatList" && <ChatList setDisplay={setDisplay}/>}
          {display==="chat" && <Chat setDisplay={setDisplay}/>}
        </div>
    </div>
  )
}

export default Messages