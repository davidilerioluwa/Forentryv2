import React from 'react';
import { AiOutlineTwitter, AiOutlineLinkedin } from 'react-icons/ai';
import img from "../../public/images/sky2.jfif"
function Footer() {
  return (
    <footer style={{"backgroundImage":`url(${img})`}} className='bg-gradient-to-r from-white via-vlblue to-white '>
      <section className='flex bg-white flex-col md:flex-row p-6 gap-8 w-full md:items-center justify-around border-y border-lgray bg-clip-padding backdrop-filter backdrop-blur-3xl bg-opacity-20'>
        <div>
          <h1 className='text-3xl text-dblue font-bold'>forEntry</h1>
          <p>Best platform to search for your entry level jobs </p>
        </div>
        <div className='flex flex-col  gap-2'>
          <h1 className='text-2xl font-bold'>For Candidates</h1>
          <div className='text-lg'>
            <h1>Browse Jobs</h1>
            <h1>Jobs Categories</h1>
            <h1>Dashboard</h1>
          </div>
        </div>

        <div className='flex flex-col   gap-2'>
          <h1 className='text-2xl font-bold'>For Employers</h1>
          <div className='text-lg'>
            <h1>Browse Candidates</h1>
            <h1>Employer Dashboard</h1>
            <h1>Post Job</h1>
          </div>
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
      <footer className='h-12 flex text-dgray bg-clip-padding backdrop-filter backdrop-blur-3xl bg-opacity-100'>
        <p className='m-auto'>2023 forEntry. All rights reserved</p>
      </footer>
    </footer>
  );
}

export default Footer;
