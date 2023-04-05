import React from 'react';
import { GrLocation } from 'react-icons/gr';

function Categories() {
  return (
    <section className='p-6'>
      <h1 className='text-center mb-4 text-3xl'>Recent jobs</h1>
      <div className='flex flex-col lg:flex-row gap-3'>
        <div className='flex flex-col sm:flex-row items-center text-center border p-4 gap-3 w-full sm:justify-between'>
          <div className='flex flex-col items-center gap-4 sm:flex-row'>
            <img src='./images/hero.jpg' className='h-32 w-32' alt='' />
            <div className=' '>
              <h1 className='font-bold'>Frontend Engineer</h1>
              <p>forEntry</p>
              <div className='flex justify-center items-center gap-2 mt-2'>
                <GrLocation />
                <p>USA</p>
              </div>
            </div>
          </div>
          <button className='border p-1 text-dblue'>Full time</button>
        </div>{' '}
        <div className='flex flex-col sm:flex-row items-center text-center border p-4 gap-3 w-full sm:justify-between'>
          <div className='flex flex-col items-center gap-4 sm:flex-row'>
            <img src='./images/hero.jpg' className='h-32 w-32' alt='' />
            <div className=' '>
              <h1 className='font-bold'>Frontend Engineer</h1>
              <p>forEntry</p>
              <div className='flex justify-center items-center gap-2 mt-2'>
                <GrLocation />
                <p>USA</p>
              </div>
            </div>
          </div>
          <button className='border p-1 text-dblue'>Full time</button>
        </div>
      </div>
    </section>
  );
}

export default Categories;
