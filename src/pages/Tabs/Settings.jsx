import React,{useEffect, useState} from 'react'
import { useSnapshot } from 'valtio'
import state from '../../store/state'
import Select from 'react-select';

const Settings = () => {
    const snap=useSnapshot(state)
    useEffect(()=>{
      state.tab="settings"
      return(()=>{state.tab=""})
    },[])

    const ShowAccount=[
      {label:"Yes",value:"yes"},
      {label:"No",value:"no"}
    ]
    const {showAccount,setShowAccount}=useState("yes")
  return (
    <div className='p-2 py-8 md:p-4 text-xs md:text-lg flex flex-col gap-4'>
        <div>
          <h1 className='font-bold text-vdblue my:4'>Account Settings</h1>
          <p className='text-sm'>Edit and change account preferences</p>
        </div>
        <div className='flex flex-col gap-4 py-4 p-2 md:p-4 border border-dblue rounded-lg bg-white'>
            <div>
              <h1 className='font-bold text-vdblue m-0 p-0'>Account Preference</h1>
              <p className='text-sm'>Change your account settings</p>
            </div>
            <div>
              <label>Show my account to employers</label>
              <Select
                defaultValue={'yes'}
                name='showAccount'
                onChange={(e)=>{setShowAccount(e.value)}}
                options={ShowAccount}
                className=' rounded-md p-2'
                required
              >
              </Select>
            </div>
            <div>
              <label>Preferred Job Location</label>
              <Select
                defaultValue={'yes'}
                name='showAccount'
                onChange={(e)=>{setShowAccount(e.value)}}
                options={ShowAccount}
                className=' rounded-md p-2'
                required
              >
              </Select>
            </div>
        </div>
        <div className='flex flex-col gap-4 py-4 p-2 md:p-4 border border-dblue rounded-lg bg-white'>
          <div>
              <h1 className='font-bold text-vdblue m-0 p-0'>Account Security</h1>
              <p className='text-sm'>improve your account ownership</p>
          </div>
          <div className='flex flex-col gap-2'>
            <p className='text-sm text-vdblue cursor-pointer'>Change Password</p>
            <p className='text-sm text-vdblue cursor-pointer'>Delete My Account</p>
          </div>
        </div>
        

    </div>
  )
}

export default Settings