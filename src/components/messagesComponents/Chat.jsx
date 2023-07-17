import React from 'react'
import ChatListComponent from "./ChatListComponent"
import state from '../../store/state'
import { useSnapshot } from 'valtio'
import chats from '../../store/chats'
import {AiOutlineMenu} from "react-icons/ai"
import { useState } from 'react'
import { useEffect } from 'react'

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
                <span className={`w-full flex ${chat.sender==="me"?"justify-end":""}`}>
                    <span className='bg-vlblue rounded-md w-fit max-w-[80%] p-2'>{chat.message}</span>
                </span>)
    }
  return ( 
    <div  className='chat bg-white w-full md:col-span-6 xl:col-span-7   rounded-md drop-shadow-xl '>
        <div className='flex justify-between items-center drop-shadow-xl h-20% bg-white rounded-md border-b border-vlblue p-2 xs:p-4'>
            <div>
                <ChatListComponent chatDetails={chat}/>
            </div>
            <div className='md:hidden text-3xl font-bold' onClick={()=> setDisplay("chatList")}>
               <AiOutlineMenu/>
            </div>
        </div>
        <div  className='chat-messages flex flex-col md:p-2 gap-2  relative h-[70%] overflow-y-auto'>
                {chat.messages.map((chat)=>(<Message chat={chat}/>))}
        </div>
        <div className='chat-input bg-white drop-shadow-xl border border-vlblue flex gap-2  p-2 h-[10%] rounded-md'>
                <input type='text' className='w-full bg-vlblue rounded-md p-2' placeholder='type something' value={text} onChange={(e)=>setText(e.target.value)}/>
                <label className='bg-vdblue px-4 py-2 text-white rounded-md flex items-center' onClick={()=>{
                    // chats[snap.activeChat].messages.push({sender:"me",message:text,time:"just now"}) 
                    setRefresh(!refresh)}}>
                    <span>Send</span>
                </label>
        </div>
    </div>
  )
}

export default Chat