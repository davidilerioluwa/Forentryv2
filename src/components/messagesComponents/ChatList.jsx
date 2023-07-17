import React from 'react'
import ChatListComponent from './ChatListComponent'
import chats from "../../store/chats"

const ChatList = ({setDisplay}) => {
  return (
    <div  className='chatList  md:col-span-6 xl:col-span-5 bg-white rounded-md p-4 overflow-y-auto grow  '>
        <h2 className=' font-bold text-lg py-2 px-2 text-vdblue'>Chats</h2>
        <input type='text' className='rounded-md border border-vlblue outline-0 w-full p-3  ' placeholder='Search'/>
        <div className='mt-10 overflow-y-hidden flex flex-col gap-2 p-2' >
            {chats.map((chat)=><ChatListComponent border={"border"} setDisplay={setDisplay} key={chat.id} chatDetails={chat}/>)}
           
        </div>
    </div>
  )
}

export default ChatList