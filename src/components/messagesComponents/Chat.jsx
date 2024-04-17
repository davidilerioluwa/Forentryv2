import React from 'react'
import ChatListComponent from "./ChatListComponent"
import state from '../../store/state'
import { useSnapshot } from 'valtio'
import chats from '../../store/chats'
import { FaCheckDouble } from "react-icons/fa";
import { CiMenuKebab } from "react-icons/ci"
import { useState } from 'react'
import { useEffect } from 'react'

import {BsArrowLeftShort} from "react-icons/bs"
const Chat = ({setDisplay}) => {
    const snap=useSnapshot(state)
    const [text,setText]=useState("")
    const [refresh,setRefresh]=useState(true)
    const chat=chats.find((chat)=>chat.id===snap.activeChat)
    
    const Message=({chat})=>{
            return(
                <span className={`w-full flex relative  ${chat.sender==="me"?"justify-end":""}`}>
                    <span className={` rounded-md text-xs sm:text-sm w-fit max-w-[80%] p-2 pb-6 ${chat.sender==="me"?"bg-dblue text-white pr-12":"bg-white text-black pl-12 "}`}>{chat.message}</span>
                    <div className={`absolute bottom-0 text-xs flex gap-1 p-1 ${chat.sender==="me"?" text-white ":" text-black "}`}> 
                        <span><FaCheckDouble/></span>
                        <span> 12:23pm</span>
                    </div>
                </span>)
    }

    useEffect(()=>{
        state.showNavbar=false
        return(()=>state.showNavbar=true)
    },[])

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