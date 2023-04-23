import React from 'react';
import { AiOutlineTwitter, AiOutlineLinkedin } from 'react-icons/ai';
function Footer() {
  return (
    <footer className='bg-dgray'>
      <section className='flex flex-col md:flex-row p-6 gap-4 w-full items-center justify-around border-y-2 border-white text-white'>
        <div>
          <h1 className='text-3xl text-center'>forEntry</h1>
          <p>Best platform to search for your entry level jobs </p>
        </div>
        <div className='flex flex-col md:flex-row items-center gap-2'>
          <h1 className='text-xl'>Home</h1>
          <h1 className='text-xl'>Jobs</h1>
          <h1 className='text-xl'>Post job</h1>
        </div>

        <div>
          <h1 className='text-2xl'>Follow us</h1>
          <div className='flex items-center gap-2'>
            <AiOutlineTwitter />
            Twitter
          </div>
          <div className='flex items-center gap-2'>
            <AiOutlineLinkedin /> LinkedIn
          </div>
        </div>
      </section>
      <footer className='h-12 bg-dgray flex'>
        <p className='m-auto'>2023 forEntry. All rights reserved</p>
      </footer>
    </footer>
  );
}

export default Footer;
