import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AiOutlineLogin,
  AiOutlineMenu,
  AiOutlineArrowLeft,
} from 'react-icons/ai';
function Navbar() {
  const [open, setOpen] = useState(false);
  const navPages = ['Home', 'About', 'Jobs', 'Companies', 'Post job'];
  return (
    <header className='h-16 z-22'>
      <nav className='flex w-full fixed top-0 h-16 bg-white border-b-1 border-dgray shadow-md'>
        <div className='flex justify-between items-center w-5/6 mx-auto '>
          <AiOutlineMenu
            className='text-xl md:hidden'
            onClick={() => setOpen(true)}
          />
          <div className='text-dblue font-bold text-2xl'>forEntry</div>
          {navPages.map((item, index) => {
            return (
              <button
                key={index}
                className='hidden md:flex flex-row gap-3 text-lblue'
              >
                {item}
              </button>
            );
          })}
          <AiOutlineLogin className='text-xl text-dblue' />
        </div>
      </nav>
      <aside
        className={`fixed w-full top-0 bottom-0 left-0  md:hidden duration-300 text-lblue z-22 flex flex-row
        ${open ? 'translate-x-50' : 'translate-x-[-750px]'}
        `}
      >
        <div className='w-3/5  bg-white h-full  py-8  px-4'>
          <div className='w-full flex items-center h-16'>
            <div className='text-dblue font-bold text-2xl'>forEntry</div>
            <AiOutlineArrowLeft
              className='ml-auto border-2 text-3xl rounded-full text-black w-8'
              onClick={() => setOpen(false)}
            />
          </div>
          <hr className='text-dgray mb-6 -ml-5 w-screen' />
          <div className='flex flex-col text-xl text-black  h-full'>
            <Link to='/' onClick={() => setOpen(false)}>
              <h1 className='p-3 hover:bg-lgray hover:text-dgray'>Home</h1>
            </Link>
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>About</h1>
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>Jobs</h1>
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>Companies</h1>
            <Link to='/post-job' onClick={() => setOpen(false)}>
              <h1 className='p-3 hover:bg-lgray hover:text-dgray'>Post job</h1>
            </Link>
          </div>
        </div>
        <div
          className='bg-dgray h-full opacity-50 w-2/5  py-8  px-4'
          onClick={() => setOpen(false)}
        />
      </aside>
    </header>
  );
}

export default Navbar;
