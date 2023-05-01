import React from 'react';
import { GrLocation } from 'react-icons/gr';
import { Link } from 'react-router-dom';

function JobList() {
  return (
    <section className='p-6'>
      <h1 className='text-center font-bold mb-4 text-4xl'>Recent jobs</h1>
      <p className='text-center text-dgray my-4'>latest job uploaded</p>
      <div className='flex flex-col md:flex-row gap-3 justify-center md:flex-wrap'>
        {/*BEGINNING ONE */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <Link to='jobs/single-job'>
            <div className='flex flex-col border border-lgray rounded-xl p-4 z-3 overflow-hidden'>
              <div className='flex justify-between w-full'>
                <p className='bg-dblue rounded-md py-1 px-4 -ml-7 text-dgray text-sm '>
                  Private
                </p>
                <p className='bg-dgray rounded-md py-1 px-4  text-lgray '>
                  Full Time
                </p>
              </div>
              <p className='bg-yellow rounded-md py-1 px-4 w-20 my-3 -ml-7 text-white'>
                urgent
              </p>
              <div className='flex flex-col items-center justify-center w-full'>
                <img
                  src='./images/hero.jpg'
                  className='h-32 w-32 rounded-full'
                  alt=''
                />
                <p className='text-xl text-lblue'>Netflix</p>
                <h1 className='font-bold text-2xl'>Software Engineer</h1>
                <p className='flex items-center gap-2 my-3 text-xl text-dgray'>
                  <GrLocation /> <span>London, UK</span>
                </p>
                <div className='flex flex-row gap-2'>
                  <p className='py-2 px-4 bg-dgray rounded-full'>App</p>
                  <p className='py-2 px-4 bg-dgray rounded-full'>Design</p>
                  <p className='py-2 px-4 bg-dgray rounded-full'>Digital</p>
                </div>
              </div>
            </div>
          </Link>
        </div>
        {/* BEGINNING TWO */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <Link to='jobs/single-job'>
            <div className='flex flex-col border border-lgray rounded-xl p-4 z-3 overflow-hidden'>
              <div className='flex justify-between w-full'>
                <p className='bg-dblue rounded-md py-1 px-4 -ml-7 text-dgray '>
                  Private
                </p>
                <p className='bg-dgray rounded-md py-1 px-4  text-lgray '>
                  Full Time
                </p>
              </div>
              <p className='bg-yellow rounded-md py-1 px-4 w-20 my-3 -ml-7 text-white'>
                urgent
              </p>
              <div className='flex flex-col items-center justify-center w-full'>
                <img
                  src='./images/hero.jpg'
                  className='h-32 w-32 rounded-full'
                  alt=''
                />
                <p className='text-xl text-lblue'>Netflix</p>
                <h1 className='font-bold text-2xl'>Software Engineer</h1>
                <p className='flex items-center gap-2 my-3 text-xl text-dgray'>
                  <GrLocation /> <span>London, UK</span>
                </p>
                <div className='flex flex-row gap-2'>
                  <p className='py-2 px-4 bg-dgray rounded-full'>App</p>
                  <p className='py-2 px-4 bg-dgray rounded-full'>Design</p>
                  <p className='py-2 px-4 bg-dgray rounded-full'>Digital</p>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* BEGINNING THREE */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <Link to='jobs/single-job'>
            <div className='flex flex-col border border-lgray rounded-xl p-4 z-3 overflow-hidden'>
              <div className='flex justify-between w-full'>
                <p className='bg-dblue rounded-md py-1 px-4  -ml-7 text-dgray '>
                  Private
                </p>
                <p className='bg-dgray rounded-md py-1 px-4  text-lgray '>
                  Full Time
                </p>
              </div>
              <p className='bg-yellow rounded-md py-1 px-4 w-20 my-3 -ml-7 text-white'>
                urgent
              </p>
              <div className='flex flex-col items-center justify-center w-full'>
                <img
                  src='./images/hero.jpg'
                  className='h-32 w-32 rounded-full'
                  alt=''
                />
                <p className='text-xl text-lblue'>Netflix</p>
                <h1 className='font-bold text-2xl'>Software Engineer</h1>
                <p className='flex items-center gap-2 my-3 text-xl text-dgray'>
                  <GrLocation /> <span>London, UK</span>
                </p>
                <div className='flex flex-row gap-2'>
                  <p className='py-2 px-4 bg-dgray rounded-full'>App</p>
                  <p className='py-2 px-4 bg-dgray rounded-full'>Design</p>
                  <p className='py-2 px-4 bg-dgray rounded-full'>Digital</p>
                </div>
              </div>
            </div>
          </Link>
        </div>
        {/* End */}
      </div>
    </section>
  );
}

export default JobList;
