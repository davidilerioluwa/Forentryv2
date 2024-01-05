import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom';
import DropDown from '../components/DropDown';
import state from '../store/state';
import { useSnapshot } from 'valtio';

const Tabs = () => {
  useEffect(()=>{
    state.showFooter=false
    return(()=>{state.showFooter=true})
  },[])
  const handleScroll=(event)=>{
    console.log(event.target)
    console.log("L");
  }
  return (
    <div className=' bg-lgray ' onScroll={handleScroll}>
      <div className='hidden lg:block px-4 '>
        <DropDown position={"fixed rounded-none z-0 drop-shadow-md left-0 border-none h-full "}/>
      </div>
      <div  className='tabs lg:ml-64 lg:pl-5'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Tabs