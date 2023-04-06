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
      <nav className='flex w-full fixed top-0 h-16 bg-lgray border-b-1 border-dgray shadow-md'>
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
        className={`fixed w-1/2 top-0 bottom-0 left-0 bg-mgray md:hidden py-8  px-4 duration-300 text-lblue z-22
        ${open ? 'translate-x-0' : 'translate-x-[-350px]'}
        `}
      >
        <div className='w-full' onClick={() => setOpen(false)}>
          <AiOutlineArrowLeft className='ml-auto border-2 text-2xl rounded-full' />
        </div>
        <div className=' text-center  h-full'>
          <Link to='/' onClick={() => setOpen(false)}>
            <h1 className='border-b-2 mt-3'>Home</h1>
          </Link>
          <h1 className='border-b-2 mt-3'>About</h1>
          <h1 className='border-b-2 mt-3'>Jobs</h1>
          <h1 className='border-b-2 mt-3'>Companies</h1>
          <Link to='/post-job' onClick={() => setOpen(false)}>
            <h1 className='border-b-2 mt-3'>Post job</h1>
          </Link>
        </div>
      </aside>
    </header>
  );
}

export default Navbar;
