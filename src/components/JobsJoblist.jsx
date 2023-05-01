import React from 'react';
import { GrLocation } from 'react-icons/gr';
import { MdOutlineWorkOutline } from 'react-icons/md';
import Select from 'react-select';
import { Link } from 'react-router-dom';
const sort = [
  { value: 'default', label: 'sort by(default)' },
  { value: 'latest', label: 'Latest' },
  { value: 'oldest', label: 'Last 24 hours' },
  { value: 'Last7days', label: 'Last 7 days' },
  { value: 'Last30days', label: 'Last 30 days' },
];
function JobsJoblist() {
  return (
    <section className='bg-lgray p-8'>
      <div>
        <h1 className='text-center p-6 text-3xl font-bold'>20 jobs</h1>
        <div className='flex flex-col lg:flex-row gap-3 justify-center md:flex-wrap'>
          {/* start */}
          <div className='lg:w-[49%]'>
            <Link to='single-job'>
              <div className='flex flex-col gap-4 border border-dgray bg-white rounded-xl p-4 z-3'>
                <div className='flex flex-row gap-4'>
                  <img
                    src='./images/hero.jpg'
                    alt=''
                    className='h-16 w-16 rounded-full'
                  />

                  <div className='flex flex-col gap-6'>
                    <h1 className='text-xl font-bold'>Frontend Developer</h1>
                    <div className='flex flex-row gap-6 text-dgray'>
                      <div className='flex items-center justify-center gap-3'>
                        <MdOutlineWorkOutline /> <p>Netflix</p>
                      </div>
                      <div className='flex items-center justify-center gap-3'>
                        <GrLocation />
                        <p>London, UK</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='flex flex-row gap-4'>
                  <p className='bg-dgray rounded-full py-1 px-4 w-24 text-lgray text-center'>
                    Full time
                  </p>
                  <p className='bg-dblue rounded-full py-1 px-4 w-24 text-dgray text-center'>
                    Private
                  </p>
                  <p className='bg-yellow rounded-full py-1 px-4  w-24 text-white text-center'>
                    Urgent
                  </p>
                </div>
              </div>
            </Link>
          </div>
          {/* end */} {/* start */}
          <div className='lg:w-[49%]'>
            <Link to='single-job'>
              <div className='flex flex-col gap-4 border border-dgray bg-white rounded-xl p-4 z-3'>
                <div className='flex flex-row gap-4'>
                  <img
                    src='./images/hero.jpg'
                    alt=''
                    className='h-16 w-16 rounded-full'
                  />

                  <div className='flex flex-col gap-6'>
                    <h1 className='text-xl font-bold'>Frontend Developer</h1>
                    <div className='flex flex-row gap-6 text-dgray'>
                      <div className='flex items-center justify-center gap-3'>
                        <MdOutlineWorkOutline /> <p>Netflix</p>
                      </div>
                      <div className='flex items-center justify-center gap-3'>
                        <GrLocation />
                        <p>London, UK</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='flex flex-row gap-4'>
                  <p className='bg-dgray rounded-full py-1 px-4 w-24 text-lgray text-center'>
                    Full time
                  </p>
                  <p className='bg-dblue rounded-full py-1 px-4 w-24 text-dgray text-center'>
                    Private
                  </p>
                  <p className='bg-yellow rounded-full py-1 px-4  w-24 text-white text-center'>
                    Urgent
                  </p>
                </div>
              </div>
            </Link>
          </div>
          {/* end */}
        </div>
      </div>
    </section>
  );
}

export default JobsJoblist;
