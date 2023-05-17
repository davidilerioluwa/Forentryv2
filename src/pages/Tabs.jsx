import React from 'react'
import { Route, Routes,Router, Outlet } from 'react-router-dom';
import DropDown from '../components/DropDown';
const Tabs = () => {
  return (
    <div className=' lg:grid lg:grid-cols-3 xl:grid-cols-10 bg-vlblue'>
      <div className='hidden lg:block px-6 flex xl:col-span-3 justify-center col-span-1'>
        <DropDown position={"fixed mt-[4px] "}/>
      </div>
      <div className='lg:col-span-2 xl:col-span-7'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Tabs