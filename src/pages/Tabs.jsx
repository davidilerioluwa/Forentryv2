import React from 'react'
import { Outlet } from 'react-router-dom';
import DropDown from '../components/DropDown';
const Tabs = () => {
  return (
    <div className=' bg-vlblue'>
      <div className='hidden lg:block px-6 '>
        <DropDown position={"fixed mt-[16px] "}/>
      </div>
      <div className='lg:ml-80 lg:pl-5'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Tabs