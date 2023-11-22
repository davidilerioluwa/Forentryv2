import React from 'react'
import ChatListComponent from "./ChatListComponent"
import state from '../../store/state'
import { useSnapshot } from 'valtio'
import chats from '../../store/chats'
import { CiMenuKebab } from "react-icons/ci"
import { useState } from 'react'
import { useEffect } from 'react'

import {BsArrowLeftShort} from "react-icons/bs"
const Chat = ({setDisplay}) => {
    const snap=useSnapshot(state)
    const [text,setText]=useState("")
    const [refresh,setRefresh]=useState(true)
    const chat=chats.find((chat)=>chat.id===snap.activeChat)
    // state.h[0].j="p"
    // console.log(snap.h[0]);
    // useEffect(() => {
    //   state.chats[snap.activeChat]="j"
    //   console.log(state.chats);
    // }, [])
    
    const Message=({chat})=>{
            return(
                <span className={`w-full flex  ${chat.sender==="me"?"justify-end":""}`}>
                    <span className={` rounded-md text-xs sm:text-sm w-fit max-w-[80%] p-2 ${chat.sender==="me"?"bg-dblue text-white":"bg-white text-black"}`}>{chat.message}</span>
                </span>)
    }
  return ( 
    // a custom class "chat" was applied here,refer to the app.css file for full details
    <div  className='chat  flex flex-col justify-between w-full h-full col-span-6 xl:col-span-7   rounded-md drop-shadow-xl '>
        <div className='flex justify-between w-full items-center drop-shadow-xl h-20% bg-white rounded-md border-b border-vlblue p-2 xs:p-4'>
            <div className='sm:hidden text-3xl font-bold text-dblue cursor-pointer' onClick={()=> setDisplay("chatList")}>
                <BsArrowLeftShort />
            </div>
            <div className='w-full'>
                <ChatListComponent chatDetails={chat}/>
            </div>
            <div className='sm:hidden text-3xl font-bold' >
                <CiMenuKebab />
            </div>
        </div>
        <div  className='chat-messages flex flex-col grow p-2 gap-2 bg-lgray overflow-y-auto'>
                {chat.messages.map((chat)=>(<Message chat={chat}/>))}
        </div>
        <div className='chat-input bg-white drop-shadow-xl sm:border border-dblue flex gap-2  p-2 h-[10%] rounded-md'>
                <input type='text' className='w-full rounded-md p-2' placeholder='write message' value={text} onChange={(e)=>setText(e.target.value)}/>
                <label className='sm:bg-vdblue px-4 py-2 font-bold text-dblue sm:text-white rounded-md flex items-center' onClick={()=>{setRefresh(!refresh)}}>
                    <span>Send</span>
                </label>
        </div>
    </div>
  )
}

export default Chat