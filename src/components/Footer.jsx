import React from 'react';
import { useSnapshot } from 'valtio';
import state from '../store/state';
function Footer() {
  const snap=useSnapshot(state)
  console.log(snap.showFooter);
  return (
    <footer className={` ${snap.showFooter?"":"hidden"}`}>
      <section className='bg-dblue border border-dblue text-white flex flex-col gap-5 px-8 py-6 text-center xxs:text-xs sm:text-sm md:text-base'>
      
        <div className='flex gap-4 justify-center'>
          <p>We value your privacy</p>
          <a href="#" className='border-b'>Read Policy</a>
        </div>
        <div className='flex gap-4 justify-center'>
          <a href="#">Terms and Conditions</a>
          <a href="#">contact Us</a>
          <a href="#">Job Posting Policy</a>
          <a href="#">Report a Problem</a>
        </div>
        <div>
          forEntry 2023&copy;
        </div>
  
      </section>
    
    </footer>
  );
}

export default Footer;
