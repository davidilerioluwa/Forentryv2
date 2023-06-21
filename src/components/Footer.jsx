import React from 'react';
import { AiOutlineTwitter, AiOutlineLinkedin } from 'react-icons/ai';
function Footer() {
  return (
    <footer  className=' '>
      <section className='flex  flex-col md:flex-row p-4 md:p-6 gap-2 md:gap-8 w-full md:items-center justify-around border-y border-lgray'>
        <div>
          <h2 className='text-3xl text-dblue font-bold'>forEntry</h2>
          <p>Best platform to search for your entry level jobs </p>
        </div>
        <div className='hidden md:flex flex-col  gap-2 '>
          <h2 className='text-2xl font-bold'>For Candidates</h2>
          <div className='text-lg'>
            <h2>Browse Jobs</h2>
            <h2>Jobs Categories</h2>
            <h2>Dashboard</h2>
          </div>
        </div>

        <div className='hidden md:flex flex-col   gap-2 '>
          <h2 className='text-2xl font-bold'>For Employers</h2>
          <div className='text-lg'>
            <h2>Browse Candidates</h2>
            <h2>Employer Dashboard</h2>
            <h2>Post Job</h2>
          </div>
        </div>

        <div>
          <h2 className='text-2xl'>Follow us</h2>
          <div className='flex items-center gap-2 inline'>
            <AiOutlineTwitter />
            Twitter
          </div>
          <div className='flex items-center gap-2'>
            <AiOutlineLinkedin /> LinkedIn
          </div>
        </div>
      </section>
      <footer className='py-2 md:h-12 flex text-dgray'>
        <p className='m-auto'>2023 forEntry. All rights reserved</p>
      </footer>
    </footer>
  );
}

export default Footer;
