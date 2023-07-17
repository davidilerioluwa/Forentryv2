import React from 'react';
import { AiOutlineTwitter, AiOutlineLinkedin } from 'react-icons/ai';
import {BsFacebook} from "react-icons/bs"
import { Link } from 'react-router-dom';
function Footer() {
  return (
    <footer  className=' '>
      <section className='flex  flex-col md:flex-row text-dblue  px-8 py-6 md:px-12 gap-2 md:gap-8 w-full md:items-center justify-between border-y border-lgray'>
        <div>
          <p>Best platform to search for your entry level jobs </p>
        </div>

        <div className='flex text-3xl gap-10 '>
            <AiOutlineTwitter />
            <AiOutlineLinkedin />
            <BsFacebook/>
        </div>
        <div className='flex gap-2 md:items-center flex-col md:flex-row text-sm' >
            <Link>Jobs</Link>
            <span className='w-1 h-1 bg-dblue rounded-full hidden md:inline'></span>
            <Link>Contact Us</Link>
        </div>
      </section>
      {/* <footer className='py-2 md:h-12 flex text-dgray'>
        <p className='m-auto'>2023 forEntry. All rights reserved</p>
      </footer> */}
    </footer>
  );
}

export default Footer;
