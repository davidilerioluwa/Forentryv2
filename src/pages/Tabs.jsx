import React from 'react'
import { Outlet } from 'react-router-dom';
import DropDown from '../components/DropDown';
const Tabs = () => {
  return (
    <div className=' bg-vlblue'>
      <div className='hidden lg:block px-4 '>
        <DropDown position={"fixed mt-[16px] "}/>
      </div>
      <div style={{minHeight:"80vh"}} className='lg:ml-64 lg:pl-5'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Tabs