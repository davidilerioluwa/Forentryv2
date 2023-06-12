import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AiOutlineLogin, AiOutlineMenu, AiFillCaretDown } from 'react-icons/ai';
import { BiLogIn } from 'react-icons/bi';
import image from "../hero.jpg"
import Login from './Login';

import { useSnapshot } from 'valtio';
import state from '../store/state';

import DropDown from './DropDown';
import Aside from './Aside';
function Navbar() {
  const [open, setOpen] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [userLogin, setUserLogin] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  const snap=useSnapshot(state)

  return (
    <header className='h-20 bg-gradient-to-r from-white via-vlblue to-white'>
      <nav className='flex w-full fixed top-0 h-20 bg-white border-b-1 border-dblue shadow-md z-20 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-20'>
        <div className='flex justify-between items-center w-5/6 mx-auto '>
          <AiOutlineMenu
            className='text-xl md:hidden text-dblue'
            onClick={() => setOpen(true)}
          />
          <div className='text-dblue font-bold text-4xl'>
            <Link to='/'>forEntry</Link>
          </div>
          <div className='hidden md:flex flex-row sm:gap-4 lg:gap-10 text-md lg:text-xl text-black'>
            <button className='hover:text-dgray'>
              <Link to='/'>Home</Link>
            </button>
            <button className='hover:text-dgray'>About</button>
            <button className='hover:text-dgray'>
              <Link to='/jobs'>Jobs</Link>
            </button>
            <button className='hover:text-dgray'>Companies</button>
          </div>
          {snap.loggedIn ? (
            <div
              onClick={() => setOpenDropdown(!openDropdown)}
              className='flex items-center'
            >
              <img
                src='/images/hero.jpg'
                className='h-16 w-16 rounded-full'
                alt=''
              />
              <AiFillCaretDown />
            </div>
          ) : (
            <div className='flex gap-4'>
              <button
                className='bg-dblue p-3 text-md lg:text-2xl rounded-md text-white hidden md:block hover:bg-lblue'
                onClick={() => setOpenLogin(true)}
              >
                Register/Login
              </button>
              <button className='border p-3 text-md lg:text-2xl rounded-md text-dblue hidden md:block hover:bg-lblue hover:text-white'>
                <Link to='/post-job'>Post Job</Link>
              </button>
              <BiLogIn
                onClick={() => setOpenLogin(true)}
                className='text-3xl text-dblue md:hidden'
              />
            </div>
          )}
        </div>
      </nav>
      {/* Aside */}
      <Aside open={open} setOpen={setOpen} setOpenLogin={setOpenLogin}/>
      {/* LOGIN */}

      {openLogin && <Login setOpenLogin={setOpenLogin} setOpen={setOpen}/>}
      {/* Dropdown */}
      {openDropdown && <DropDown position={"fixed top-[75px] right-[15px]"} setOpenDropdown={setOpenDropdown}/>}
    </header>
  );
}

export default Navbar;
