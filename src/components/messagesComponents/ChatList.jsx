import React,{useEffect} from 'react'
import state from '../../store/state'
import ChatListComponent from './ChatListComponent'
import chats from "../../store/chats"

const ChatList = ({setDisplay}) => {
  useEffect(()=>{
    state.showNavbar=true
},[])
  return (
    <div  className=' h-full col-span-6 xl:col-span-5 bg-white rounded-md p-4 overflow-y-auto grow  '>
        <h2 className=' font-bold text-lg py-2 px-2 text-vdblue'>Chats</h2>
        <div className=' overflow-y-hidden flex flex-col gap-2 p-2' >
            {chats.map((chat)=><ChatListComponent border={"border"} setDisplay={setDisplay} key={chat.id} chatDetails={chat}/>)}
           
        </div>
    </div>
  )
}

export default ChatList