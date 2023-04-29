import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AiOutlineLogin,
  AiOutlineMenu,
  AiOutlineArrowLeft,
} from 'react-icons/ai';
import Login from './Login';
function Navbar() {
  const [open, setOpen] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  return (
    <header className='h-20 '>
      <nav className='flex w-full fixed top-0 h-20 bg-white border-b-1 border-dblue shadow-md'>
        <div className='flex justify-between items-center w-5/6 mx-auto '>
          <AiOutlineMenu
            className='text-xl md:hidden'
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
          <div className='flex gap-4'>
            <button
              className='bg-dgray p-3 text-md lg:text-2xl rounded-md  hidden md:block hover:bg-lgray hover:text-dgray'
              onClick={() => setOpenLogin(true)}
            >
              Register/Login
            </button>
            <button className='bg-dblue p-3 text-md lg:text-2xl rounded-md text-white hidden md:block hover:bg-lblue'>
              <Link to='/post-job'>Post Job</Link>
            </button>
            <AiOutlineLogin
              onClick={() => setOpenLogin(true)}
              className='text-xl text-dblue md:hidden'
            />
          </div>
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
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>
              <Link to='/' onClick={() => setOpen(false)}>
                Home
              </Link>
            </h1>
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>About</h1>
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>
              <Link to='/jobs' onClick={() => setOpen(false)}>
                Jobs
              </Link>
            </h1>
            <h1 className='p-3 hover:bg-lgray hover:text-dgray'>Companies</h1>
            <Link to='/post-job' onClick={() => setOpen(false)}>
              <button className='bg-dblue hover:bg-lblue p-3 my-4 text-md lg:text-2xl rounded-md text-white w-full'>
                Post Job
              </button>
            </Link>
            <button
              className='bg-lgray p-3 text-md lg:text-2xl rounded-md text-dblue  md:block hover:bg-dgray hover:text-lgray'
              onClick={() => setOpenLogin(true)}
            >
              Login
            </button>
          </div>
        </div>
        <div
          className='bg-dgray h-full opacity-70 w-2/5  py-8  px-4'
          onClick={() => setOpen(false)}
        />
      </aside>
      {/* LOGIN */}

      {openLogin && <Login setOpenLogin={setOpenLogin} />}
    </header>
  );
}

export default Navbar;
