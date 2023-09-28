import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom';
import DropDown from '../components/DropDown';

const Tabs = () => {
  useEffect(()=>{

  },[])
  return (
    <div className=' bg-vlblue '>
      <div className='hidden lg:block px-4 '>
        <DropDown position={"fixed mt-[16px] "}/>
      </div>
      <div  className='tabs lg:ml-64 lg:pl-5'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Tabs