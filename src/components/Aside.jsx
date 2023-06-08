import React from 'react';
import { AiOutlineArrowLeft } from 'react-icons/ai';
import { Link } from 'react-router-dom';
import { useSnapshot } from 'valtio';
import state from '../store/state';

function Aside({ open, setOpen, setOpenLogin }) {
  const snap=useSnapshot(state)
  return (
    <aside
      className={`fixed w-full top-0 bottom-0 left-0  md:hidden duration-300 text-lblue z-40 flex flex-row
        ${open ? 'flex' : 'hidden'}
        `}
    >
      <div className='w-3/5  bg-white h-full  '>
        <div className='w-full flex items-center h-24 py-8  px-4 '>
          <div className='text-dblue font-bold text-2xl'>forEntry</div>
          <AiOutlineArrowLeft
            className='ml-auto border-2  text-3xl rounded-full text-dblue w-8'
            onClick={() => setOpen(false)}
          />
        </div>
        <hr className='text-dblue   w-full' />
        <div className='flex flex-col text-xl text-black  h-full py-4  px-4'>
          <Link to='/' onClick={() => setOpen(false)}>
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>Home</h1>
          </Link>
          <h1 className='p-3 hover:bg-lgray hover:text-dgray'>About</h1>
          <Link to='/jobs' onClick={() => setOpen(false)}>
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>Jobs</h1>
          </Link>
          <h1 className='p-3 hover:bg-lgray hover:text-dgray'>Companies</h1>
          <Link to='/post-job' onClick={() => setOpen(false)}>
            <button className='bg-dblue hover:bg-lblue p-3 my-4 text-md lg:text-2xl rounded-md text-white w-full'>
              Post Job
            </button>
          </Link>
          {!snap.loggedIn && <button
            className='border border-dblue p-3 text-md lg:text-2xl rounded-md text-dblue  md:block hover:bg-dgray hover:text-lgray'
            onClick={() => setOpenLogin(true)}
          >
            Login
          </button>}
        </div>
      </div>
      <div
        className='bg-dgray h-full opacity-70 w-2/5  py-8  px-4'
        onClick={() => setOpen(false)}
      />
    </aside>
  );
}

export default Aside;
