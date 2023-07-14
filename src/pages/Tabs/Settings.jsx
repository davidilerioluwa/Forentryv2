import React,{useEffect} from 'react'
import { useSnapshot } from 'valtio'
import state from '../../store/state'

const Settings = () => {
    const snap=useSnapshot(state)
    useEffect(()=>{
      state.tab="settings"
      return(()=>{state.tab=""})
    },[])
  return (
    <div className='p-2 py-8 md:p-4 text-xs md:text-lg'>
        <h1 className='font-bold text-vdblue my:4'>Settings</h1>
        <div className='flex flex-col gap-4 py-4 md:p-4'>
            <div className='flex gap-2 justify-between bg-white w-full p-2 md:p-8 rounded-md items-center'>
                <span>Email </span>
                <span className='text-dblue'>abc@gmail.com</span>
                <button className='border border-dblue text-dblue px-4 py-2 rounded-md'>update email</button>
            </div>
            <div className='flex gap-2 justify-between bg-white w-full p-2 md:p-8 rounded-md'>
                <span>Password </span>
                <span className='text-dblue'>never changed before</span>
                <button className='border border-dblue text-dblue px-4 py-2 rounded-md'>change Password</button>
            </div>

        </div>
        

    </div>
  )
}

export default Settings