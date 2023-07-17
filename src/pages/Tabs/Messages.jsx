import React, { useState,useEffect } from 'react'
import Chat from '../../components/messagesComponents/Chat'
import ChatList from '../../components/messagesComponents/ChatList'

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
    <div >
        <div className=' flex  flex-col md:grid grid-cols-12 gap-2 xl:gap-10 md:p-4 items-center justify-center hidden md:inline'>
          <ChatList setDisplay={setDisplay}/>
          <Chat setDisplay={setDisplay}/>
        </div>
        <div className=' flex  flex-col md:grid grid-cols-12 gap-2 xl:gap-10 md:p-4 items-center justify-center md:hidden'>
          {display==="chatList" && <ChatList setDisplay={setDisplay}/>}
          {display==="chat" && <Chat setDisplay={setDisplay}/>}
        </div>
    </div>
  )
}

export default Messages