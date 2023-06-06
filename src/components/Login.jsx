import React, { useState } from 'react';
import { GrClose } from 'react-icons/gr';

function Login({ setOpenLogin }) {
  const [openSignUp, setOpenSignUp] = useState(false);
  return (
    <section
      className='fixed flex top-0 bottom-0 left-0 right-0  p-12 w-full h-full z-50'
      style={{ backgroundColor: 'rgba(128, 128, 128, 0.8)' }}
    >
      <div className='bg-white relative p-8 m-auto w-full max-w-screen-sm  rounded-lg h-full overflow-y-auto'>
        <GrClose
          className='text-4xl absolute top-2 right-2 ml-auto cursor-pointer bg-lgray p-2 hover:bg-dblue hover:text-white rounded-md'
          onClick={() => setOpenLogin(false)}
        />
        {openSignUp ? (
          <SignUpDetails />
        ) : (
          <LoginDetails setOpenSignUp={setOpenSignUp} />
        )}
      </div>
    </section>
  );
}

function LoginDetails({ setOpenSignUp }) {
  return (
    <>
      <h1 className='text-center text-black font-bold pb-4 text-xl'>
        Login to <span className='text-dblue text-2xl'>forEntry</span>
      </h1>
      <form action='' className='flex flex-col gap-6'>
        <div className='flex flex-col gap-2'>
          <label htmlFor='' className=' font-bold'>
            Email
          </label>
          <input
            type='email'
            placeholder='email'
            className='bg-vlblue  rounded-md outline-none p-4'
          />
        </div>

        <div className='flex flex-col gap-2'>
          <label htmlFor='' className=' font-bold'>
            Password
          </label>
          <input
            type='password'
            placeholder='password'
            className='bg-vlblue  rounded-md outline-none p-4'
          />
        </div>

        <div className='flex justify-between'>
          <div className='flex items-center gap-2'>
            <input type='checkbox' />
            <p>Remember me</p>
          </div>
          <p className='text-dblue font-bold cursor-pointer'>forgot password?</p>
        </div>
        <button className='bg-dblue font-bold hover:bg-lblue h-12 rounded-md text-lgray'>
          LOGIN
        </button>
      </form>
      <p className='text-center py-4'>
        Don't have an account?
        <span
          className='font-bold text-dblue hover:text-dblue cursor-pointer pl-2'
          onClick={() => setOpenSignUp(true)}
        >
          SignUp
        </span>
      </p>
      <h1 className='text-center font-bold my-2'> OR</h1>
      <button
        type='submit'
        className=' w-full  hover:bg-dblue p-4 rounded-md text-dblue hover:text-lgray border border-dblue'
      >
        LogIn with Facebook
      </button>
      <button
        type='submit'
        className=' w-full  p-4 mt-4 rounded-md text-red border border-red hover:bg-red hover:text-white'
      >
        LogIn with Gmail
      </button>
    </>
  );
}

function SignUpDetails() {
  return (
    <>
      <h1 className='text-center text-black font-bold text-3xl py-6'>
        Create a new forEntry account
      </h1>
      <form action='' className='flex flex-col gap-6'>
        <div className='flex flex-col gap-2'>
          <label htmlFor='' className='text-lg text-dgray'>
            Email
          </label>
          <input
            type='email'
            className='bg-lgray h-12 rounded-md outline-none p-2'
          />
        </div>

        <div className='flex flex-col gap-2'>
          <label htmlFor='' className='text-lg text-dgray'>
            Password
          </label>
          <input
            type='password'
            className='bg-lgray h-12 rounded-md outline-none p-2'
          />
        </div>
        <button className='bg-dblue font-bold hover:bg-lblue h-12 rounded-md text-lgray'>
          Register
        </button>
      </form>
      <h1 className='text-center font-bold my-2'> OR</h1>
      <button
        type='submit'
        className='bg-dgray w-full font-bold hover:bg-lgray h-12 rounded-md text-lgray hover:text-dgray'
      >
        SignUp with Google
      </button>
    </>
  );
}

export default Login;
